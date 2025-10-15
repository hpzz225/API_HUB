import type { NodeSchemaType } from '@/validation/nodetierSchema';
import { Server, AlertTriangle } from 'lucide-react';
import { NodeStatusBadge } from '../customs/node-status-badge';

import { formatDate } from '@/lib/utils';
import { isNodeNearExpiration, isNodeExpired } from '@/lib/utils';
import { ExpirationBadge } from '../customs/expiration-badge';

interface NodeListItemProps {
    node: NodeSchemaType;
    isActive: boolean;
    onClick: () => void;
}

export const NodeListItem = ({
    node,
    isActive,
    onClick,
}: NodeListItemProps) => {
    const nearExpiration = isNodeNearExpiration(node.outdateAt);
    const expired = isNodeExpired(node.outdateAt);
    const needsAttention =
        node.state !== 'Removed' && (nearExpiration || expired);

    return (
        <div
            className={`p-3 border-b cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
                isActive
                    ? 'bg-gray-50 border-l-4 border-l-blue-500'
                    : 'hover:border-l-4 hover:border-l-blue-200'
            } ${needsAttention ? 'bg-amber-50/50' : ''}`}
            onClick={onClick}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center max-w-[60%]">
                    <Server className="w-4 h-4 mr-2 flex-shrink-0 text-gray-500" />
                    <span className="font-medium truncate">{node.name}</span>
                    {needsAttention && (
                        <AlertTriangle className="w-4 h-4 ml-2 flex-shrink-0 text-amber-500" />
                    )}
                </div>
                <NodeStatusBadge status={node.state} disableHover />
            </div>

            <div className="mt-2 text-xs text-gray-500">
                <div className="flex flex-col space-y-1">
                    <div className="truncate">ID: {node.id}</div>
                    {node.state !== 'Removed' && (
                        <>
                            <div>
                                Expires:{' '}
                                {formatDate(node.outdateAt) ||
                                    'No expiration date'}
                            </div>
                            {node.outdateAt && (
                                <div className="mt-1">
                                    <ExpirationBadge
                                        outdateAt={node.outdateAt}
                                        size="sm"
                                    />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
