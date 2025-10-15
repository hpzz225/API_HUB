import { RefreshCw, Server } from 'lucide-react';
import { Button } from '../ui/button';

interface EmptyTierStateProps {
    onRefresh: () => void;
}

export const EmptyTierState = ({ onRefresh }: EmptyTierStateProps) => {
    return (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
            <Server className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
                No Node Tiers Available
            </h3>
            <p className="text-gray-500 mb-4">
                There are currently no node tiers available for comparison.
            </p>
            <Button variant="outline" onClick={onRefresh}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
            </Button>
        </div>
    );
};
