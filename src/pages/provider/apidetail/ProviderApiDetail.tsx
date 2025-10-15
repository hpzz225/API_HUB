import { useParams, useNavigate } from 'react-router-dom';

import { useDeleteMyApi, useMyApiDetail } from '@/hooks/use-provider-apis';

import { ApiDetailLoadingState } from '@/components/provider/provider-api-detail/api-detail-loading-state';
import { ApiDetailErrorState } from '@/components/provider/provider-api-detail/api-detail-error-state';
import { ApiDetailHeader } from '@/components/provider/provider-api-detail/api-detail-header';
import { ApiDetailContent } from '@/components/provider/provider-api-detail/api-detail-content';
import { ApiCard } from '@/components/provider/provider-api-detail/api-card';
import { useCategories, useTags } from '@/hooks/use-api';

export default function ProviderApiDetail() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const { data, isLoading, isError, error, refetch, isFetching } =
        useMyApiDetail(id);

    const { getTagName } = useTags();
    const { getCategoryName } = useCategories();
    const deleteApiMutation = useDeleteMyApi();

    const handleDeleteApi = () => {
        if (!data || !id) return;

        deleteApiMutation.mutate(id, {
            onSuccess: () => {
                // Navigate after successful deletion
                navigate('/provider');
            },
        });
    };

    if (isLoading || isFetching) {
        return <ApiDetailLoadingState />;
    }

    if (isError || !data) {
        return <ApiDetailErrorState error={error} onRetry={refetch} />;
    }

    return (
        <div className="container mx-auto py-8 mt-20 space-y-6">
            <ApiDetailHeader
                data={data}
                onDelete={handleDeleteApi}
                isDeleting={deleteApiMutation.isPending}
                refetch={refetch}
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <ApiDetailContent
                    data={data}
                    getTagName={getTagName}
                    getCategoryName={getCategoryName}
                />
                <div className="space-y-6">
                    <ApiCard
                        data={data}
                        getTagName={getTagName}
                        getCategoryName={getCategoryName}
                    />
                </div>
            </div>
        </div>
    );
}
