import { useSelector, useDispatch, shallowEqual } from 'react-redux';
import { useMutation } from '@tanstack/react-query';
import { useMemo } from 'react';
import type { RootState } from '@/store/store';
import { apiConfig } from '@/services/apiConfig';
import { handleErrorApi } from '@/lib/utils';
import { setRepos } from '@/store/reposSlice';

export const useGitHubRepos = () => {
    const dispatch = useDispatch();
    const { repos, githubUser, selectedRepo, searchQuery } = useSelector(
        (state: RootState) => ({
            repos: state.repos.repos,
            githubUser: state.repos.githubUser,
            selectedRepo: state.repos.selectedRepo,
            searchQuery: state.repos.searchQuery,
        }),
        shallowEqual
    );

    const authGithubMutation = useMutation({
        mutationFn: () => apiConfig.authGitHub().then((res) => res.payload),
        onSuccess: (data) => {
            window.location.href = data.data;
        },
        onError: (err) => handleErrorApi(err),
    });

    const authCallbackMutation = useMutation({
        mutationFn: ({ code, state }: { code: string; state: string }) =>
            apiConfig.authCallback(code, state).then((res) => res.payload),
        onSuccess: (response) => {
            dispatch(setRepos(response.data));
        },

        onError: (error) => {
            handleErrorApi(error);
            // setTimeout(() => authCallbackMutation.reset(), 3000);
        },
    });

    return useMemo(
        () => ({
            state: {
                repos,
                githubUser,
                selectedRepo,
                searchQuery,
            },
            actions: {
                authGithub: {
                    sync: authGithubMutation.mutate,
                    isLoading: authGithubMutation.isPending,
                    error: authGithubMutation.error,
                },
                authCallback: {
                    sync: authCallbackMutation.mutate,
                    isLoading: authCallbackMutation.isPending,
                    error: authCallbackMutation.error,
                    isSuccess: authCallbackMutation.isSuccess,
                },
            },
        }),
        [
            repos,
            githubUser,
            selectedRepo,
            searchQuery,
            authGithubMutation.mutate,
            authGithubMutation.isPending,
            authGithubMutation.error,
            authCallbackMutation.mutate,
            authCallbackMutation.isPending,
            authCallbackMutation.error,
            authCallbackMutation.isSuccess,
        ]
    );
};
