import { apiConfig } from '@/services/apiConfig';
import { store } from '@/store/store';
import {
    FetchRepoFilesBodyType,
    SubmitApiBodyType,
} from '@/validation/repositorySchema';
import { useMutation } from '@tanstack/react-query';

export const useGitHubActions = () => {
    const fetchRepoFilesMutation = useMutation({
        mutationFn: async (data: FetchRepoFilesBodyType) =>
            apiConfig.fetchRepoFiles(data).then((res) => res.payload),

        onError: (error) => {
            console.log('Fetch Repo Files Error:', error);
        },
    });

    const submitApiServiceMutation = useMutation({
        mutationFn: (data: SubmitApiBodyType) =>
            apiConfig.submitApiService(data).then((res) => res.payload),
        onError: (error) => console.log(error.message),
    });

    const saveDraftMutation = useMutation({
        mutationFn: async (data: SubmitApiBodyType) => {
            const response = await fetch(
                'https://apihub-official.duckdns.org/api/apiservice/draft',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${store.getState().auth.token}`,
                    },
                    body: JSON.stringify({
                        ...data,
                    }),
                }
            );

            if (!response.ok) {
                throw new Error(`Failed to save draft: ${response.status}`);
            }

            return response.json();
        },

        onError: (error) => {
            console.log(error.message);
        },
    });

    const extractEnvVarsMutation = useMutation({
        mutationFn: (body: string) =>
            apiConfig.extractEnvVars(body).then((res) => res.payload),
        onError: (error) => console.log(error.message),
    });

    return {
        fetchRepoFiles: {
            mutate: fetchRepoFilesMutation.mutate,
            isLoading: fetchRepoFilesMutation.isPending,
            isSuccess: fetchRepoFilesMutation.isSuccess,
            data: fetchRepoFilesMutation.data,
            error: fetchRepoFilesMutation.error,
        },
        submitApiService: {
            mutate: submitApiServiceMutation.mutate,
            isLoading: submitApiServiceMutation.isPending,
            isSuccess: submitApiServiceMutation.isSuccess,
            data: submitApiServiceMutation.data,
            error: submitApiServiceMutation.error,
        },
        saveDraft: {
            mutate: saveDraftMutation.mutate,
            isLoading: saveDraftMutation.isPending,
            isSuccess: saveDraftMutation.isSuccess,
            data: saveDraftMutation.data,
            error: saveDraftMutation.error,
        },
        extractEnvVars: {
            mutate: extractEnvVarsMutation.mutate,
            isLoading: extractEnvVarsMutation.isPending,
            isSuccess: extractEnvVarsMutation.isSuccess,
            data: extractEnvVarsMutation.data,
            error: extractEnvVarsMutation.error,
        },
    };
};
