import { useQuery } from '@tanstack/react-query';
import { apiConfig } from '@/services/apiConfig';

import { useMemo } from 'react';

export const apiKeys = {
    all: ['apis'] as const,
    lists: () => [...apiKeys.all, 'list'] as const,
    list: (filters: unknown) => [...apiKeys.lists(), filters] as const,
    categories: () => ['categories'] as const,
    tags: () => ['tags'] as const,
    detail: (id?: string) => [...apiKeys.all, 'detail', id] as const,
};

export function useApis() {
    return useQuery({
        queryKey: apiKeys.lists(),
        queryFn: async () => {
            const response = await apiConfig.getOdataApis();
            console.log('OData API response received');
            return response.payload.value;
        },
        // ...
    });
}

export function useCategories() {
    const categoriesQuery = useQuery({
        queryKey: apiKeys.categories(),
        queryFn: async () => {
            try {
                const response = await apiConfig.getCategories();
                return response.payload.data || []; // Provide default empty array
            } catch (error) {
                // handleErrorApi(error);
                // Return empty array instead of throwing to prevent breaking the UI
                console.error('Failed to fetch categories:', error);
                return [];
            }
        },
        staleTime: Number.POSITIVE_INFINITY,
    });

    const categoryMap = useMemo(() => {
        const map = new Map<string, string>();
        categoriesQuery.data?.forEach((category) =>
            map.set(category.id, category.name)
        );
        return map;
    }, [categoriesQuery.data]);

    const getCategoryName = (categoryId: string): string =>
        categoryMap.get(categoryId) || 'Uncategorized';

    return {
        categories: categoriesQuery.data || [],
        categoriesLoading: categoriesQuery.isLoading,
        categoriesIsError: categoriesQuery.isError,
        categoriesError: categoriesQuery.isError ? categoriesQuery.error : null,
        categoriesFetching: categoriesQuery.isFetching,
        categoriesRefetch: categoriesQuery.refetch,
        getCategoryName,
    };
}

export const useTags = () => {
    const tagsQuery = useQuery({
        queryKey: apiKeys.tags(),
        queryFn: async () => {
            try {
                const response = await apiConfig.getTags();
                return response.payload.data || []; // Provide default empty array
            } catch (error) {
                // handleErrorApi(error);
                // Return empty array instead of throwing to prevent breaking the UI
                console.error('Failed to fetch tags:', error);
                return [];
            }
        },
        staleTime: Number.POSITIVE_INFINITY,
    });
    const tagsMap = useMemo(() => {
        const map = new Map<string, string>();
        tagsQuery.data?.forEach((tag) => map.set(tag.id, tag.tagName));
        return map;
    }, [tagsQuery.data]);
    const getTagName = (tagId: string): string =>
        tagsMap.get(tagId) || 'Untagged';

    return {
        tags: tagsQuery.data || [],
        tagsLoading: tagsQuery.isLoading,
        tagsIsError: tagsQuery.isError,
        tagsFetching: tagsQuery.isFetching,
        tagsError: tagsQuery.isError ? tagsQuery.error : null,
        tagsRefetch: tagsQuery.refetch,
        getTagName,
    };
};
export function useApiDetail(id?: string, enabled = true) {
    return useQuery({
        queryKey: apiKeys.detail(id),
        queryFn: async () => {
            if (!id) throw new Error('API ID is required');
            const response = await apiConfig.getApiDetail(id);
            if (!response.payload) {
                throw new Error(
                    `Error fetching API details: ${response.status}`
                );
            }
            return response.payload.data;
        },
        enabled: !!id && enabled,
    });
}
