import { handleErrorApi } from '@/lib/utils';
import { apiConfig } from '@/services/apiConfig';
import { ApiSchemaType } from '@/validation/apiSchema';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from './use-toast';

export const providerKeys = {
    base: ['provider-apis'] as const,
    lists: () => [...providerKeys.base, 'provider-apis-lists'] as const,
    detail: (id: string) =>
        [...providerKeys.base, 'provider-apis-detail', id] as const,
};

export const useMyApi = () => {
    return useQuery<ApiSchemaType[]>({
        queryKey: providerKeys.lists(),
        queryFn: async () => {
            const response = await apiConfig.getMyApis();
            return response.payload.data;
        },
    });
};

//get my api detail
export const useMyApiDetail = (id: string | undefined) => {
    return useQuery<ApiSchemaType>({
        queryKey: providerKeys.detail(id || ''), // Provide a fallback for the query key
        queryFn: async () => {
            if (!id) throw new Error('API ID is required');

            try {
                const response = await apiConfig.getApiServiceDetail(id);
                return response.payload.data;
            } catch (error) {
                handleErrorApi(error);
                throw error;
            }
        },
        enabled: !!id, // Only run the query if id exists
    });
};

//delete my api
export const useDeleteMyApi = () => {
    const queryClient = useQueryClient();
    const { toast } = useToast();

    return useMutation({
        mutationFn: async (id: string) => {
            if (!id) throw new Error('API ID is required');
            try {
                const response = await apiConfig.deleteMyApi(id);
                return response.payload;
            } catch (error) {
                handleErrorApi(error); // Show error toast here
                throw error;
            }
        },
        onSuccess: (data, apiId) => {
            // Invalidate the specific API detail query
            queryClient.invalidateQueries({
                queryKey: providerKeys.detail(apiId),
            });

            // Invalidate the list query to update the list of APIs
            queryClient.invalidateQueries({ queryKey: providerKeys.lists() });

            // Show success toast
            toast({
                title: 'API deleted',
                description:
                    data.data || 'The API has been successfully deleted.',
            });
        },
    });
};
