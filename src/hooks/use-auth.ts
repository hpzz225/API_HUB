import { useSelector, useDispatch, shallowEqual } from 'react-redux';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import type { RootState } from '@/store/store';
import { apiConfig } from '@/services/apiConfig';
import { setCredentials, clearAuth } from '@/store/authSlice';
import { logError } from '@/lib/utils';
import type {
    ForgotPasswordFormData,
    LoginFormData,
    RegisterFormData,
    ResetPasswordApiPayload,
    VerifyEmailFormData,
} from '@/validation/authSchema';
import { clearRepoState } from '@/store/reposSlice';

export const useAuth = () => {
    const dispatch = useDispatch();
    const queryClient = useQueryClient();

    const { user, isAuthenticated } = useSelector(
        (state: RootState) => ({
            user: state.auth.user,
            isAuthenticated: state.auth.isAuthenticated,
        }),
        shallowEqual
    );

    const loginMutation = useMutation({
        mutationFn: async (data: LoginFormData) => {
            const response = await apiConfig.login(data);

            if (!response.payload) {
                throw new Error('Failed to login');
            }
            return response.payload;
        },
        onSuccess: (data) => {
            dispatch(setCredentials(data.data));
        },
        onError: (error) => {
            logError(error);
        },
    });

    const googleAuthMutation = useMutation({
        mutationFn: (token: string) =>
            apiConfig.loginWithGoogle(token).then((res) => res.payload),
        onSuccess: (data) => {
            dispatch(setCredentials(data.data));
            queryClient.setQueryData(['user'], data.data.user);
        },
        onError: (error) => logError('Google Login Error:', error),
    });

    const logoutMutation = useMutation({
        mutationFn: () => apiConfig.logout().then((res) => res.payload),
        onSuccess: () => {
            dispatch(clearAuth());
            localStorage.removeItem('github_token');
            dispatch(clearRepoState());
            queryClient.clear();
        },
        onError: (error) => logError('Logout Error:', error),
    });

    const registerMutation = useMutation({
        mutationFn: (data: RegisterFormData) =>
            apiConfig.register(data).then((res) => res.payload),
        onError: (error) => logError('Register Error:', error),
    });

    const verifyEmailMutation = useMutation({
        mutationFn: (data: VerifyEmailFormData) =>
            apiConfig.verifyEmail(data).then((res) => res.payload),
        onError: (error) => logError('Verify Email Error:', error),
    });

    const forgotPasswordMutation = useMutation({
        mutationFn: (data: ForgotPasswordFormData) =>
            apiConfig.forgotPassword(data).then((res) => res.payload),
        onError: (error) => logError('Forgot Password Error:', error),
    });

    const resetPasswordMutation = useMutation({
        mutationFn: (data: ResetPasswordApiPayload) =>
            apiConfig.resetPassword(data).then((res) => res.payload),
        onError: (error) => logError('Reset Password Error:', error),
    });

    const resendEmailMutation = useMutation({
        mutationFn: (email: string) =>
            apiConfig.resendVerifiedCodeEmail(email).then((res) => res.payload),
        onError: (error) => logError('Resend Email Error:', error),
    });

    return useMemo(
        () => ({
            state: {
                user,
                isAuthenticated,
            },
            actions: {
                login: {
                    async: loginMutation.mutateAsync,
                    isLoading: loginMutation.isPending,
                    error: loginMutation.error,
                },
                googleAuth: {
                    async: googleAuthMutation.mutateAsync,
                    isLoading: googleAuthMutation.isPending,
                    error: googleAuthMutation.error,
                },
                logout: {
                    async: logoutMutation.mutateAsync,
                    isLoading: logoutMutation.isPending,
                    error: logoutMutation.error,
                },
                register: {
                    async: registerMutation.mutateAsync,
                    isLoading: registerMutation.isPending,
                    error: registerMutation.error,
                },
                verifyEmail: {
                    async: verifyEmailMutation.mutateAsync,
                    isLoading: verifyEmailMutation.isPending,
                    error: verifyEmailMutation.error,
                },
                forgotPassword: {
                    async: forgotPasswordMutation.mutateAsync,
                    isLoading: forgotPasswordMutation.isPending,
                    error: forgotPasswordMutation.error,
                },
                resetPassword: {
                    async: resetPasswordMutation.mutateAsync,
                    isLoading: resetPasswordMutation.isPending,
                    error: resetPasswordMutation.error,
                },
                resendEmail: {
                    async: resendEmailMutation.mutateAsync,
                    isLoading: resendEmailMutation.isPending,
                    error: resendEmailMutation.error,
                },
            },
        }),
        [
            user,
            isAuthenticated,
            loginMutation.mutateAsync,
            loginMutation.isPending,
            loginMutation.error,
            googleAuthMutation.mutateAsync,
            googleAuthMutation.isPending,
            googleAuthMutation.error,
            logoutMutation.mutateAsync,
            logoutMutation.isPending,
            logoutMutation.error,
            registerMutation.mutateAsync,
            registerMutation.isPending,
            registerMutation.error,
            verifyEmailMutation.mutateAsync,
            verifyEmailMutation.isPending,
            verifyEmailMutation.error,
            forgotPasswordMutation.mutateAsync,
            forgotPasswordMutation.isPending,
            forgotPasswordMutation.error,
            resetPasswordMutation.mutateAsync,
            resetPasswordMutation.isPending,
            resetPasswordMutation.error,
            resendEmailMutation.mutateAsync,
            resendEmailMutation.isPending,
            resendEmailMutation.error,
        ]
    );
};
