import { useState, useMemo } from 'react';
import { useClientNodes } from '@/hooks/use-node';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { RefreshCw, Search, XCircle } from 'lucide-react';

import { NodeListItem } from '@/components/node-management/node-list-item';
import { NodeDetails } from '@/components/node-management/node-details';
import { NodeStatusType } from '@/validation/nodetierSchema';

// Main component
export default function ClientNodeManagement() {
    const { data, isLoading, isFetching, isError, refetch } = useClientNodes();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<NodeStatusType | 'all'>(
        'all'
    );
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

    // Handle filter change with type safety
    const handleStatusFilterChange = (value: string) => {
        // Type assertion to ensure value matches NodeStatusType | 'all'
        const validValue = ['all', 'Active', 'Inactive', 'Removed'].includes(
            value
        )
            ? (value as NodeStatusType | 'all')
            : 'all';
        setStatusFilter(validValue);
    };

    // Filter nodes based on search term and status filter
    const filteredNodes = useMemo(() => {
        if (!data?.nodes) return [];

        return data.nodes.filter((node) => {
            const matchesSearch =
                node.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                node.id.toLowerCase().includes(searchTerm.toLowerCase());

            let matchesStatus = true;
            if (statusFilter !== 'all') {
                matchesStatus = node.state === statusFilter;
            }

            return matchesSearch && matchesStatus;
        });
    }, [data?.nodes, searchTerm, statusFilter]);

    // Get selected node and its tier from map
    const selectedNode = useMemo(() => {
        if (!selectedNodeId || !data?.nodes) return null;
        return data.nodes.find((node) => node.id === selectedNodeId) || null;
    }, [selectedNodeId, data?.nodes]);

    const selectedNodeTierFromMap = useMemo(() => {
        if (!selectedNode || !data?.tierMap) return null;
        return data.tierMap.get(selectedNode.nodeTierId) || null;
    }, [selectedNode, data?.tierMap]);

    // Show loading screen for both initial load and refetch
    if (isLoading || isFetching) {
        return (
            <div className="container mx-auto px-4 my-20">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold">APIs on My Nodes</h1>
                        <p className="text-gray-500 mt-1">
                            Manage your client API nodes, monitor their status,
                            and configure deployments
                        </p>
                    </div>
                    <Button variant="outline" size="sm" disabled>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Refreshing...
                    </Button>
                </div>
                <div className="flex justify-center items-center h-[calc(100vh-250px)]">
                    <RefreshCw className="w-8 h-8 animate-spin text-gray-400" />
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="container mx-auto px-4 my-20">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold">APIs on My Nodes</h1>
                        <p className="text-gray-500 mt-1">
                            Manage your client API nodes, monitor their status,
                            and configure deployments
                        </p>
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => refetch()}
                        disabled={isFetching}
                    >
                        <RefreshCw
                            className={`w-4 h-4 mr-2 ${
                                isFetching ? 'animate-spin' : ''
                            }`}
                        />
                        {isFetching ? 'Retrying...' : 'Retry'}
                    </Button>
                </div>
                <Card className="border-red-200 bg-red-50">
                    <CardContent className="flex items-center p-4">
                        <XCircle className="w-6 h-6 text-red-500 mr-3" />
                        <div>
                            <h3 className="font-medium text-red-800">
                                Error Loading Nodes
                            </h3>
                            <p className="text-red-600 text-sm">
                                Failed to load your nodes.
                            </p>
                            <Button
                                variant="outline"
                                size="sm"
                                className="mt-2"
                                onClick={() => refetch()}
                                disabled={isFetching}
                            >
                                <RefreshCw
                                    className={`w-4 h-4 mr-2 ${
                                        isFetching ? 'animate-spin' : ''
                                    }`}
                                />
                                {isFetching ? 'Retrying...' : 'Retry'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 my-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-bold">APIs on My Nodes</h1>
                    <p className="text-gray-500 mt-1">
                        Manage and monitor all APIs deployed and running on your
                        nodes (VPS).
                        <br /> Easily track status, performance, and
                        configurations of each API.
                    </p>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => refetch()}
                    disabled={isFetching}
                >
                    <RefreshCw
                        className={`w-4 h-4 mr-2 ${
                            isFetching ? 'animate-spin' : ''
                        }`}
                    />
                    {isFetching ? 'Refreshing...' : 'Refresh'}
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[calc(100vh-100px)]">
                {/* Left sidebar with search and filters */}
                <div className="md:col-span-1 border rounded-lg flex flex-col overflow-y-auto">
                    <div className="p-3 bg-gray-50 border-b flex-shrink-0">
                        <div className="relative mb-3">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                            <Input
                                placeholder="Search nodes..."
                                className="pl-10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <Select
                            value={statusFilter}
                            onValueChange={handleStatusFilterChange}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    All Statuses
                                </SelectItem>
                                <SelectItem value="Active">Active</SelectItem>
                                <SelectItem value="Inactive">
                                    Inactive
                                </SelectItem>
                                <SelectItem value="Removed">Removed</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="overflow-y-auto flex-grow">
                        {filteredNodes.length > 0 ? (
                            filteredNodes.map((node) => (
                                <NodeListItem
                                    key={node.id}
                                    node={node}
                                    isActive={selectedNodeId === node.id}
                                    onClick={() => setSelectedNodeId(node.id)}
                                />
                            ))
                        ) : (
                            <div className="p-4 text-center text-gray-500">
                                <p>No nodes match your current filters</p>
                                {(searchTerm || statusFilter !== 'all') && (
                                    <Button
                                        variant="link"
                                        size="sm"
                                        className="mt-2"
                                        onClick={() => {
                                            setSearchTerm('');
                                            setStatusFilter('all');
                                        }}
                                    >
                                        Clear Filters
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right panel with node details */}
                <div className="md:col-span-3 border rounded-lg h-full overflow-hidden">
                    <NodeDetails
                        node={selectedNode}
                        nodeTierFromMap={selectedNodeTierFromMap}
                    />
                </div>
            </div>
        </div>
    );
}
