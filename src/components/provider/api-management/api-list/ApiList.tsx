import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import { ApiLoadingState } from './ApiLoadingState';
import { ApiErrorState } from './ApiErrorState';
import { ApiEmptyState } from './ApiEmptyState';
import { ApiGridView } from './ApiGridView';
import { ApiTableView } from './ApiTableView';
import { ApiFilterBar } from './ApiFilterBar';
import { ApiSearch } from './ApiSearch';
import { useMyApi } from '@/hooks/use-provider-apis';
import { apiConfig } from '@/services/apiConfig';
import { handleErrorApi } from '@/lib/utils';
import { ApiStatusType } from '@/validation/apiSchema';

export default function ApisList() {
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    // const [statusFilter, setStatusFilter] = useState<string>('all');
    const [statusFilter, setStatusFilter] = useState<ApiStatusType | 'all'>(
        'all'
    );
    const [isDeleting, setIsDeleting] = useState(false);
    const navigate = useNavigate();

    const {
        data: myApis = [],
        error: myApisError,
        isLoading: myApisLoading,
        isFetching: myApisIsFetching,
        refetch: myApisRefetch,
    } = useMyApi();

    const handleRefresh = useCallback(async () => {
        await myApisRefetch();
    }, [myApisRefetch]);

    // const filteredApis = useMemo(() => {
    //     return myApis.filter((api) => {
    //         const matchesSearch =
    //             api.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    //             api.description
    //                 .toLowerCase()
    //                 .includes(searchQuery.toLowerCase()) ||
    //             api.githubRepo
    //                 .toLowerCase()
    //                 .includes(searchQuery.toLowerCase());

    //         const matchesStatus =
    //             statusFilter === 'all' ||
    //             api.state.toLowerCase() === statusFilter.toLowerCase();

    //         return matchesSearch && matchesStatus;
    //     });
    // }, [myApis, searchQuery, statusFilter]);
    const filteredApis = useMemo(() => {
        return myApis.filter((api) => {
            const matchesSearch =
                api.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                api.description
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase()) ||
                api.githubRepo
                    .toLowerCase()
                    .includes(searchQuery.toLowerCase());

            const matchesStatus =
                statusFilter === 'all' || api.state === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [myApis, searchQuery, statusFilter]);
    const handleViewDetails = useCallback(
        (apiId: string) => {
            navigate(`/provider/apis/${apiId}`);
        },
        [navigate]
    );

    const handleEditApi = useCallback(
        (apiId: string) => {
            navigate(`/provider/apis/${apiId}/edit`);
        },
        [navigate]
    );

    const handleDeleteApi = useCallback(
        async (apiId: string, apiName: string) => {
            if (!apiId) return;

            setIsDeleting(true);
            try {
                const response = await apiConfig.deleteMyApi(apiId);
                if (!response.payload) {
                    throw new Error('API not found');
                }
                await myApisRefetch();

                toast({
                    title: 'API Deleted',
                    description: `"${apiName}" has been successfully deleted.`,
                });
            } catch (error) {
                handleErrorApi(error);
            } finally {
                setIsDeleting(false);
            }
        },
        [myApisRefetch, toast]
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2">
                <ApiSearch
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
                <ApiFilterBar
                    statusFilter={statusFilter}
                    setStatusFilter={setStatusFilter}
                    viewMode={viewMode}
                    setViewMode={setViewMode}
                    refreshing={myApisIsFetching}
                    handleRefresh={handleRefresh}
                />
            </div>
            {myApisLoading || myApisIsFetching ? (
                <ApiLoadingState />
            ) : myApisError ? (
                <ApiErrorState
                    error={myApisError.message}
                    retry={myApisRefetch}
                />
            ) : filteredApis.length === 0 ? (
                <ApiEmptyState
                    searchQuery={searchQuery}
                    statusFilter={statusFilter}
                />
            ) : viewMode === 'grid' ? (
                <ApiGridView
                    apis={filteredApis}
                    onViewDetails={handleViewDetails}
                    onEdit={handleEditApi}
                    isDeleting={isDeleting}
                    onDelete={handleDeleteApi}
                />
            ) : (
                <ApiTableView
                    apis={filteredApis}
                    onViewDetails={handleViewDetails}
                    onEdit={handleEditApi}
                    isDeleting={isDeleting}
                    onDelete={handleDeleteApi}
                />
            )}
        </div>
    );
}
