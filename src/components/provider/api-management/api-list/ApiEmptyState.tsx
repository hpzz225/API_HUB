import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ApiEmptyStateProps {
    searchQuery: string;
    statusFilter: string;
}

export function ApiEmptyState({
    searchQuery,
    statusFilter,
}: ApiEmptyStateProps) {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <div className="text-center">
                <p className="text-lg font-medium text-gray-900">
                    No APIs found
                </p>
                <p className="text-sm text-gray-500 mt-1">
                    {searchQuery || statusFilter !== 'all'
                        ? 'Try different search terms or filters'
                        : 'Create your first API to get started'}
                </p>
                {!searchQuery && statusFilter === 'all' && (
                    <Button
                        className="mt-4"
                        onClick={() => navigate('/provider/new')}
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        Create API
                    </Button>
                )}
            </div>
        </div>
    );
}
