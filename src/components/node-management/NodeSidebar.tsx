// import { useState } from 'react';
// import { Search, Server } from 'lucide-react';
// import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Input } from '@/components/ui/input';
// import { Skeleton } from '@/components/ui/skeleton';

// import type { NodeSchemaType } from '@/validation/nodetierSchema';
// import { formatDate } from '@/lib/utils';

// interface NodeSidebarProps {
//     nodes: NodeSchemaType[];
//     selectedNode: NodeSchemaType | null;
//     onSelectNode: (node: NodeSchemaType) => void;
//     isLoading: boolean;
// }

// export function NodeSidebar({
//     nodes,
//     selectedNode,
//     onSelectNode,
//     isLoading,
// }: NodeSidebarProps) {
//     const [searchQuery, setSearchQuery] = useState('');

//     // Get badge variant based on state
//     const getStateBadge = (state: string) => {
//         switch (state.toLowerCase()) {
//             case 'active':
//                 return (
//                     <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
//                         Active
//                     </Badge>
//                 );
//             case 'inactive':
//                 return (
//                     <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
//                         Inactive
//                     </Badge>
//                 );
//             case 'pending':
//                 return (
//                     <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
//                         Pending
//                     </Badge>
//                 );
//             case 'error':
//                 return (
//                     <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
//                         Error
//                     </Badge>
//                 );
//             default:
//                 return <Badge variant="outline">{state}</Badge>;
//         }
//     };

//     // Filter nodes based on search query
//     const filteredNodes = nodes.filter(
//         (node) =>
//             node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//             node.id.toLowerCase().includes(searchQuery.toLowerCase())
//     );

//     return (
//         <Card>
//             <CardHeader className="pb-2">
//                 <CardTitle className="text-lg flex items-center justify-between">
//                     <div className="flex items-center">
//                         <Server className="h-5 w-5 mr-2 text-gray-500" />
//                         My Nodes
//                     </div>
//                     <Badge>{nodes.length}</Badge>
//                 </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//                 <div className="relative">
//                     <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//                     <Input
//                         placeholder="Search nodes..."
//                         className="pl-8"
//                         value={searchQuery}
//                         onChange={(e) => setSearchQuery(e.target.value)}
//                     />
//                 </div>

//                 {isLoading ? (
//                     <div className="space-y-2">
//                         <Skeleton className="h-12 w-full" />
//                         <Skeleton className="h-12 w-full" />
//                         <Skeleton className="h-12 w-full" />
//                     </div>
//                 ) : filteredNodes.length === 0 ? (
//                     <div className="text-center py-6 text-gray-500">
//                         No nodes found
//                     </div>
//                 ) : (
//                     <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
//                         {filteredNodes.map((node) => (
//                             <div
//                                 key={node.id}
//                                 className={`p-3 rounded-md cursor-pointer transition-colors ${
//                                     selectedNode?.id === node.id
//                                         ? 'bg-gray-100 border-gray-300'
//                                         : 'bg-white hover:bg-gray-50 border-gray-200'
//                                 } border relative`}
//                                 onClick={() => onSelectNode(node)}
//                             >
//                                 <div className="flex justify-between items-start">
//                                     <div className="truncate">
//                                         <p
//                                             className="font-medium truncate"
//                                             title={node.name}
//                                         >
//                                             {/* {node.name.split('-')[1]} */}
//                                             {node.name}
//                                         </p>
//                                         <p className="text-xs text-gray-500 truncate">
//                                             ID: {node.id.substring(0, 8)}...
//                                         </p>
//                                     </div>
//                                     <div className="flex items-center gap-2">
//                                         {getStateBadge(node.state)}
//                                     </div>
//                                 </div>
//                                 <div className="mt-2 flex justify-between items-center text-xs text-gray-500">
//                                     <span>
//                                         Expires: {formatDate(node.outdateAt)}
//                                     </span>
//                                     <Badge
//                                         variant="outline"
//                                         className="text-xs"
//                                     >
//                                         {node.apiId ? '1 API' : 'No API'}
//                                     </Badge>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 )}
//             </CardContent>
//         </Card>
//     );
// }

import { useState } from 'react';
import { Search, Server, X } from 'lucide-react';
import {
    Card,
    CardHeader,
    CardContent,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

import type { NodeSchemaType } from '@/validation/nodetierSchema';
import { formatDate } from '@/lib/utils';

interface NodeSidebarProps {
    nodes: NodeSchemaType[];
    selectedNode: NodeSchemaType | null;
    onSelectNode: (node: NodeSchemaType) => void;
    onClearSelection?: () => void; // Thêm prop này
    isLoading: boolean;
}

export function NodeSidebar({
    nodes,
    selectedNode,
    onSelectNode,
    onClearSelection, // Nhận prop này
    isLoading,
}: NodeSidebarProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    // Đếm số lượng node theo trạng thái
    const activeNodesCount = nodes.filter(
        (node) => node.state.toLowerCase() === 'active'
    ).length;

    const inactiveNodesCount = nodes.filter(
        (node) => node.state.toLowerCase() !== 'active'
    ).length;

    // Get badge variant based on state
    const getStateBadge = (state: string) => {
        switch (state.toLowerCase()) {
            case 'active':
                return (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                        Active
                    </Badge>
                );
            case 'inactive':
                return (
                    <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
                        Inactive
                    </Badge>
                );
            case 'pending':
                return (
                    <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
                        Pending
                    </Badge>
                );
            case 'error':
                return (
                    <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
                        Error
                    </Badge>
                );
            default:
                return <Badge variant="outline">{state}</Badge>;
        }
    };

    // Filter nodes based on search query AND status filter
    const filteredNodes = nodes.filter((node) => {
        // Lọc theo search query
        const matchesSearch =
            node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            node.id.toLowerCase().includes(searchQuery.toLowerCase());

        // Lọc theo trạng thái
        let matchesStatus = true;
        if (statusFilter === 'active') {
            matchesStatus = node.state.toLowerCase() === 'active';
        } else if (statusFilter === 'inactive') {
            matchesStatus = node.state.toLowerCase() !== 'active';
        }

        return matchesSearch && matchesStatus;
    });

    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center justify-between">
                    <div className="flex items-center">
                        <Server className="h-5 w-5 mr-2 text-gray-500" />
                        My Nodes
                    </div>
                    <Badge>{nodes.length}</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Tabs để lọc theo trạng thái */}
                <Tabs
                    value={statusFilter}
                    onValueChange={setStatusFilter}
                    className="w-full"
                >
                    <TabsList className="grid grid-cols-3 w-full">
                        <TabsTrigger value="all">
                            All ({nodes.length})
                        </TabsTrigger>
                        <TabsTrigger value="active">
                            Active ({activeNodesCount})
                        </TabsTrigger>
                        <TabsTrigger value="inactive">
                            Inactive ({inactiveNodesCount})
                        </TabsTrigger>
                    </TabsList>
                </Tabs>

                <div className="relative">
                    <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        placeholder="Search nodes..."
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {isLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                ) : filteredNodes.length === 0 ? (
                    <div className="text-center py-6 text-gray-500">
                        No nodes found
                    </div>
                ) : (
                    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                        {filteredNodes.map((node) => (
                            <div
                                key={node.id}
                                className={`p-3 rounded-md cursor-pointer transition-colors ${
                                    selectedNode?.id === node.id
                                        ? 'bg-gray-100 border-gray-300'
                                        : 'bg-white hover:bg-gray-50 border-gray-200'
                                } border relative`}
                                onClick={() => onSelectNode(node)}
                            >
                                <div className="flex justify-between items-start">
                                    <div className="truncate">
                                        <p
                                            className="font-medium truncate"
                                            title={node.name}
                                        >
                                            {node.name}
                                        </p>
                                        <p className="text-xs text-gray-500 truncate">
                                            ID: {node.id.substring(0, 8)}...
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {getStateBadge(node.state)}
                                    </div>
                                </div>
                                <div className="mt-2 flex justify-between items-center text-xs text-gray-500">
                                    <span>
                                        Expires: {formatDate(node.outdateAt)}
                                    </span>
                                    <Badge
                                        variant="outline"
                                        className="text-xs"
                                    >
                                        {node.apiId ? '1 API' : 'No API'}
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>

            {/* Thêm nút bỏ chọn ở dưới cùng khi có node được chọn */}
            {selectedNode && onClearSelection && (
                <CardFooter className="pt-0 pb-4 px-6">
                    <Button
                        variant="outline"
                        size="sm"
                        className="w-full text-gray-600"
                        onClick={onClearSelection}
                    >
                        <X className="h-4 w-4 mr-2" />
                        Clear selection
                    </Button>
                </CardFooter>
            )}
        </Card>
    );
}
