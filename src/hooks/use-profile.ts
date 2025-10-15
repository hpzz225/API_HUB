// import { useMemo } from 'react';
// import { useSelector, shallowEqual } from 'react-redux';
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import { handleErrorApi } from '@/lib/utils';
// import { apiConfig } from '@/services/apiConfig';
// import type { RootState } from '@/store/store';
// import type {
//     ProfileResType,
//     ProfileUpdateFormData,
//     ProfileUpdateResType,
// } from '@/validation/accountSchema';
// import { useDispatch } from 'react-redux';
// import { updateUser } from '@/store/authSlice';

// export const useProfile = () => {
//     const queryClient = useQueryClient();
//     const dispatch = useDispatch();
//     const { isAuthenticated } = useSelector(
//         (state: RootState) => ({
//             isAuthenticated: state.auth.isAuthenticated,
//         }),
//         shallowEqual
//     );

//     const profileQuery = useQuery<ProfileResType, Error>({
//         queryKey: ['profile'],
//         queryFn: async () => {
//             const response = await apiConfig.profile();
//             if (!response.payload || !response.payload.data) {
//                 throw new Error('Failed to fetch profile');
//             }
//             return response.payload;
//         },

//         staleTime: 5 * 60 * 1000,
//         gcTime: 15 * 60 * 1000,
//         enabled: isAuthenticated,
//     });

//     const updateProfileMutation = useMutation<
//         ProfileUpdateResType,
//         Error,
//         ProfileUpdateFormData
//     >({
//         mutationFn: async (data: ProfileUpdateFormData) => {
//             const response = await apiConfig.updateProfile(data);
//             return response.payload;
//         },
//         onSuccess: async (newData) => {
//             if (newData?.data) {
//                 queryClient.setQueryData<ProfileResType>(
//                     ['profile'],
//                     (oldData) => {
//                         if (!oldData) return oldData;
//                         return {
//                             ...oldData,
//                             data: {
//                                 ...oldData.data,
//                                 ...newData.data,
//                             },
//                         };
//                     }
//                 );
//                 dispatch(updateUser(newData.data));
//             }
//         },
//         onError: (error) => {
//             handleErrorApi(error);
//         },
//     });

//     return useMemo(
//         () => ({
//             state: {
//                 profile: profileQuery.data?.data,
//                 message: profileQuery.data?.message,
//                 isLoading: profileQuery.isLoading,
//                 isFetching: profileQuery.isFetching,
//                 isError: profileQuery.isError,
//                 error: profileQuery.error,
//             },

//             actions: {
//                 refetch: profileQuery.refetch,
//                 updateProfile: {
//                     async: updateProfileMutation.mutateAsync,
//                     isLoading: updateProfileMutation.isPending,
//                     error: updateProfileMutation.error,
//                 },
//             },
//         }),
//         [
//             profileQuery.data,
//             profileQuery.isLoading,
//             profileQuery.isFetching,
//             profileQuery.isError,
//             profileQuery.error,
//             profileQuery.refetch,
//             updateProfileMutation.mutateAsync,
//             updateProfileMutation.isPending,
//             updateProfileMutation.error,
//         ]
//     );

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from '@/hooks/use-toast';
import { apiConfig } from '@/services/apiConfig';
import { useDispatch } from 'react-redux';
import { updateUser } from '@/store/authSlice';
import type {
    ProfileResType,
    ProfileUpdateFormData,
} from '@/validation/accountSchema';

export const useProfile = () => {
    const queryClient = useQueryClient();
    const dispatch = useDispatch();

    // Profile query with optimized settings
    const profileQuery = useQuery({
        queryKey: ['profile'],
        queryFn: async () => {
            const response = await apiConfig.profile();
            if (!response.payload?.success || !response.payload?.data) {
                throw new Error(
                    response.payload?.message || 'Failed to fetch profile'
                );
            }
            return response.payload;
        },
        // Optimized settings for production
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 30 * 60 * 1000,
        refetchOnWindowFocus: import.meta.env.PROD,

        retry: (failureCount, error) => {
            // Custom retry logic
            if (error instanceof Error && error.message.includes('401')) {
                return false; // Don't retry auth errors
            }
            return failureCount < 3; // Retry up to 3 times for other errors
        },
    });

    // Update profile mutation với optimistic updates
    const updateProfileMutation = useMutation({
        mutationFn: async (data: ProfileUpdateFormData) => {
            const response = await apiConfig.updateProfile(data);
            if (!response.payload?.success) {
                throw new Error(
                    response.payload?.message || 'Failed to update profile'
                );
            }
            return response.payload;
        },
        // Optimistic update để UX tốt hơn
        onMutate: async (newData) => {
            // Hủy các refetch đang chờ
            await queryClient.cancelQueries({ queryKey: ['profile'] });

            // Lưu trữ trạng thái trước đó
            const previousProfile = queryClient.getQueryData<ProfileResType>([
                'profile',
            ]);

            // Cập nhật optimistic
            if (previousProfile) {
                queryClient.setQueryData<ProfileResType>(['profile'], {
                    ...previousProfile,
                    data: {
                        ...previousProfile.data,
                        ...newData,
                        // Xử lý đối tượng address lồng nhau
                        address: {
                            ...previousProfile.data.address,
                            ...newData.address,
                        },
                    },
                });
            }

            // Trả về context với snapshot
            return { previousProfile };
        },
        onSuccess: (newData) => {
            if (newData?.data) {
                // Cập nhật cache query với phản hồi thực tế
                queryClient.setQueryData<ProfileResType>(
                    ['profile'],
                    (oldProfile) => {
                        if (!oldProfile) {
                            return newData as ProfileResType;
                        }
                        return {
                            ...oldProfile,
                            data: {
                                ...oldProfile.data,
                                ...newData.data,
                            },
                            message: newData.message,
                        };
                    }
                );

                // Cập nhật Redux store
                dispatch(updateUser(newData.data));

                // Hiển thị toast thành công
                toast({
                    title: 'Profile Updated',
                    description:
                        newData.message ||
                        'Your profile has been updated successfully',
                });
            }
        },
        onError: (error, _variables, context) => {
            // Nếu mutation thất bại, sử dụng context từ onMutate để rollback
            if (context?.previousProfile) {
                queryClient.setQueryData<ProfileResType>(
                    ['profile'],
                    context.previousProfile
                );
            }

            // Hiển thị toast lỗi
            toast({
                title: 'Update Failed',
                description:
                    error instanceof Error
                        ? error.message
                        : 'Failed to update profile',
                variant: 'destructive',
            });
        },
        onSettled: () => {
            // Luôn refetch sau khi lỗi hoặc thành công để đảm bảo tính nhất quán dữ liệu
            queryClient.invalidateQueries({ queryKey: ['profile'] });
        },
    });
    // Stripe connection mutations
    const stripeOnboardingMutation = useMutation({
        mutationFn: async () => {
            const response = await apiConfig.connectStripe();
            if (!response.payload?.success || !response.payload?.data) {
                throw new Error(
                    response.payload?.message ||
                        'Failed to get Stripe onboarding link'
                );
            }
            return response.payload.data;
        },
        onSuccess: (url) => {
            window.location.href = url;
        },
        onError: (error) => {
            toast({
                title: 'Stripe Connection Failed',
                description:
                    error instanceof Error
                        ? error.message
                        : 'Failed to connect to Stripe',
                variant: 'destructive',
            });
        },
    });

    const stripeLoginMutation = useMutation({
        mutationFn: async () => {
            const response = await apiConfig.stripeLogin();
            if (!response.payload?.success || !response.payload?.data) {
                throw new Error(
                    response.payload?.message ||
                        'Failed to get Stripe login link'
                );
            }
            return response.payload.data;
        },
        onSuccess: (url) => {
            window.location.href = url;
        },
        onError: (error) => {
            toast({
                title: 'Stripe Login Failed',
                description:
                    error instanceof Error
                        ? error.message
                        : 'Failed to access Stripe dashboard',
                variant: 'destructive',
            });
        },
    });

    return {
        state: {
            profile: profileQuery.data?.data,
            message: profileQuery.data?.message,
            isLoading: profileQuery.isLoading,
            isFetching: profileQuery.isFetching,
            isError: profileQuery.isError,
            error: profileQuery.error,
            isSuccess: profileQuery.isSuccess,
            status: profileQuery.status,
        },

        actions: {
            refetch: profileQuery.refetch,
            updateProfile: {
                mutate: updateProfileMutation.mutate,
                mutateAsync: updateProfileMutation.mutateAsync,
                isPending: updateProfileMutation.isPending,
                isError: updateProfileMutation.isError,
                error: updateProfileMutation.error,
                reset: updateProfileMutation.reset,
            },
            stripeOnboarding: {
                mutate: stripeOnboardingMutation.mutate,
                mutateAsync: stripeOnboardingMutation.mutateAsync,
                isPending: stripeOnboardingMutation.isPending,
                isError: stripeOnboardingMutation.isError,
                error: stripeOnboardingMutation.error,
            },
            stripeLogin: {
                mutate: stripeLoginMutation.mutate,
                mutateAsync: stripeLoginMutation.mutateAsync,
                isPending: stripeLoginMutation.isPending,
                isError: stripeLoginMutation.isError,
                error: stripeLoginMutation.error,
            },
        },
    };
};
