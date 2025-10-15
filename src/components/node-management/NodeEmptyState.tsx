import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { PlusCircle, Server } from 'lucide-react';

interface NodeEmptyStateProps {
    hasNodes: boolean;
}

export function NodeEmptyState({ hasNodes }: NodeEmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center border rounded-lg bg-gray-50">
            <div className="bg-gray-100 p-4 rounded-full mb-4">
                <Server className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">
                {hasNodes ? 'No Node Selected' : 'No Nodes Found'}
            </h3>
            <p className="text-gray-500 max-w-md mb-6">
                {hasNodes
                    ? 'Select a node from the sidebar to view its statistics, logs, and deployed APIs.'
                    : "You don't have any nodes yet.Add a new api ."}
            </p>
            {!hasNodes && (
                <Button asChild>
                    <Link to="/node-tiers">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add a new api
                    </Link>
                </Button>
            )}
        </div>
    );
}
