// import { useState, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import {
//   Search,
//   Plus,
//   Clock,
//   Users,
//   MoreVertical,
//   Play,
//   Pause,
//   RefreshCw,
//   Trash,
// } from "lucide-react";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

// import { Progress } from "@/components/ui/progress";
// import { LoadingSpinner } from "@/components/customs/loading-spinner";

// interface DemoNode {
//   id: string;
//   name: string;
//   status: "running" | "stopped" | "restarting";
//   uptime: string;
//   users: number;
//   cpu: number;
//   memory: number;
//   storage: number;
//   region: string;
// }

// export default function DemoNodes() {
//   const [loading, setLoading] = useState(true);
//   const [nodes, setNodes] = useState<DemoNode[]>([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchNodes = async () => {
//       try {
//         // In a real app, replace with actual API call
//         // const response = await fetch('https://apihub-official.duckdns.org/api/demo-nodes');
//         // const data = await response.json();

//         // Simulating API response
//         setTimeout(() => {
//           const mockData: DemoNode[] = [
//             {
//               id: "1",
//               name: "Payment API Demo Node",
//               status: "running",
//               uptime: "15d 7h 23m",
//               users: 42,
//               cpu: 35,
//               memory: 60,
//               storage: 45,
//               region: "us-east-1",
//             },
//             {
//               id: "2",
//               name: "Authentication API Demo",
//               status: "running",
//               uptime: "7d 12h 45m",
//               users: 28,
//               cpu: 25,
//               memory: 40,
//               storage: 30,
//               region: "eu-west-1",
//             },
//             {
//               id: "3",
//               name: "Analytics API Demo",
//               status: "stopped",
//               uptime: "0d 0h 0m",
//               users: 0,
//               cpu: 0,
//               memory: 0,
//               storage: 15,
//               region: "ap-southeast-1",
//             },
//             {
//               id: "4",
//               name: "Content API Demo",
//               status: "restarting",
//               uptime: "0d 0h 5m",
//               users: 3,
//               cpu: 80,
//               memory: 75,
//               storage: 25,
//               region: "us-west-2",
//             },
//           ];
//           setNodes(mockData);
//           setLoading(false);
//         }, 1000);
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load demo nodes");
//         setLoading(false);
//       }
//     };

//     fetchNodes();
//   }, []);

//   const filteredNodes = nodes.filter((node) =>
//     node.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case "running":
//         return "bg-green-100 text-green-800";
//       case "stopped":
//         return "bg-red-100 text-red-800";
//       case "restarting":
//         return "bg-yellow-100 text-yellow-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   const getStatusIcon = (status: string) => {
//     switch (status) {
//       case "running":
//         return <Play className="h-3 w-3 mr-1" />;
//       case "stopped":
//         return <Pause className="h-3 w-3 mr-1" />;
//       case "restarting":
//         return <RefreshCw className="h-3 w-3 mr-1 animate-spin" />;
//       default:
//         return null;
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         22222222222222222222222
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <LoadingSpinner />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <p className="text-red-500">{error}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//         <div className="relative w-full sm:w-80">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
//           <Input
//             placeholder="Search demo nodes..."
//             className="pl-10"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>
//         <Button>
//           <Plus className="h-4 w-4 mr-2" /> Create Demo Node
//         </Button>
//       </div>

//       {filteredNodes.length === 0 ? (
//         <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg border border-dashed border-gray-300">
//           <div className="text-center">
//             <p className="text-lg font-medium text-gray-900">
//               No demo nodes found
//             </p>
//             <p className="text-sm text-gray-500 mt-1">
//               {searchQuery
//                 ? "Try a different search term"
//                 : "Create your first demo node to get started"}
//             </p>
//             {!searchQuery && (
//               <Button className="mt-4">
//                 <Plus className="h-4 w-4 mr-2" /> Create Demo Node
//               </Button>
//             )}
//           </div>
//         </div>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           {filteredNodes.map((node) => (
//             <Card key={node.id}>
//               <CardHeader className="pb-2">
//                 <div className="flex justify-between items-start">
//                   <div>
//                     <CardTitle className="text-lg">{node.name}</CardTitle>
//                     <div className="flex items-center gap-2 mt-1">
//                       <Badge
//                         variant="outline"
//                         className={getStatusColor(node.status)}
//                       >
//                         <div className="flex items-center">
//                           {getStatusIcon(node.status)}
//                           {node.status.charAt(0).toUpperCase() +
//                             node.status.slice(1)}
//                         </div>
//                       </Badge>
//                       <Badge variant="outline">{node.region}</Badge>
//                     </div>
//                   </div>
//                   <DropdownMenu>
//                     <DropdownMenuTrigger asChild>
//                       <Button variant="ghost" size="icon" className="h-8 w-8">
//                         <MoreVertical className="h-4 w-4" />
//                       </Button>
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent align="end">
//                       {node.status === "running" ? (
//                         <DropdownMenuItem>
//                           <Pause className="h-4 w-4 mr-2" /> Stop
//                         </DropdownMenuItem>
//                       ) : (
//                         <DropdownMenuItem>
//                           <Play className="h-4 w-4 mr-2" /> Start
//                         </DropdownMenuItem>
//                       )}
//                       <DropdownMenuItem>
//                         <RefreshCw className="h-4 w-4 mr-2" /> Restart
//                       </DropdownMenuItem>
//                       <DropdownMenuItem className="text-red-600">
//                         <Trash className="h-4 w-4 mr-2" /> Delete
//                       </DropdownMenuItem>
//                     </DropdownMenuContent>
//                   </DropdownMenu>
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="flex items-center gap-2">
//                     <Clock className="h-4 w-4 text-muted-foreground" />
//                     <div>
//                       <p className="text-sm font-medium">Uptime</p>
//                       <p className="text-sm text-muted-foreground">
//                         {node.uptime}
//                       </p>
//                     </div>
//                   </div>
//                   <div className="flex items-center gap-2">
//                     <Users className="h-4 w-4 text-muted-foreground" />
//                     <div>
//                       <p className="text-sm font-medium">Active Users</p>
//                       <p className="text-sm text-muted-foreground">
//                         {node.users}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-4 space-y-3">
//                   <div>
//                     <div className="flex justify-between items-center mb-1">
//                       <p className="text-sm font-medium">CPU</p>
//                       <p className="text-sm text-muted-foreground">
//                         {node.cpu}%
//                       </p>
//                     </div>
//                     <Progress value={node.cpu} className="h-2" />
//                   </div>
//                   <div>
//                     <div className="flex justify-between items-center mb-1">
//                       <p className="text-sm font-medium">Memory</p>
//                       <p className="text-sm text-muted-foreground">
//                         {node.memory}%
//                       </p>
//                     </div>
//                     <Progress value={node.memory} className="h-2" />
//                   </div>
//                   <div>
//                     <div className="flex justify-between items-center mb-1">
//                       <p className="text-sm font-medium">Storage</p>
//                       <p className="text-sm text-muted-foreground">
//                         {node.storage}%
//                       </p>
//                     </div>
//                     <Progress value={node.storage} className="h-2" />
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { apiConfig } from '@/services/apiConfig';
import { handleErrorApi, log } from '@/lib/utils';
import {
    Server,
    RefreshCw,
    MoreVertical,
    ExternalLink,
    Trash,
    RotateCw,
    AlertCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { formatDate, getNodeStateColor, getUsageColorClass } from '@/lib/utils';
import type {
    NodeSchemaType,
    NodeTierSchemaType,
} from '@/validation/nodetierSchema';

// Define a type for demo node stats
interface DemoNodeStats {
    cpu: number;
    memory: number;
    requests: number;
    actualCpuMillicores?: number;
    actualMemoryMiB?: number;
}

export default function DemoNodes() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [demoNodes, setDemoNodes] = useState<NodeSchemaType[]>([]);
    const [providerNodes, setProviderNodes] = useState<NodeSchemaType[]>([]);
    const [selectedNode, setSelectedNode] = useState<NodeSchemaType | null>(
        null
    );
    const [nodeStats, setNodeStats] = useState<Record<string, DemoNodeStats>>(
        {}
    );
    const [isLoadingStats, setIsLoadingStats] = useState(false);
    log('isLoadingStats', isLoadingStats);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [nodeToDelete, setNodeToDelete] = useState<NodeSchemaType | null>(
        null
    );
    const [isDeleting, setIsDeleting] = useState(false);
    const [isRestarting, setIsRestarting] = useState(false);
    const [restartingNodeId, setRestartingNodeId] = useState<string | null>(
        null
    );
    const [nodeTiers, setNodeTiers] = useState<NodeTierSchemaType[]>([]);
    const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
    const [nodeDetailsDialogOpen, setNodeDetailsDialogOpen] = useState(false);

    // Handlers for restart, refresh, and delete node
    const handleRestartNode = async (nodeId: string) => {
        setIsRestarting(true);
        setRestartingNodeId(nodeId);
        try {
            // const response = await apiConfig.restartNode(nodeId);
            // if (!response.payload) {
            //     throw new Error(`Failed to restart node: ${response.status}`);
            // }
            toast({
                title: 'Node Restarted',
                description: 'Node restart initiated successfully.',
            });
            // Refresh node data after restart
            fetchDemoNodes();
        } catch (error) {
            console.error('Error restarting node:', error);
            toast({
                variant: 'destructive',
                title: 'Error Restarting Node',
                description:
                    'Failed to initiate node restart. Please try again.',
            });
        } finally {
            setIsRestarting(false);
            setRestartingNodeId(null);
        }
    };

    const handleRefresh = async () => {
        setIsRefreshing(true);
        try {
            await fetchDemoNodes();
            toast({
                title: 'Nodes Refreshed',
                description: 'Successfully refreshed the node list.',
            });
        } catch (error) {
            console.error('Error refreshing nodes:', error);
            toast({
                variant: 'destructive',
                title: 'Error Refreshing Nodes',
                description:
                    'Failed to refresh the node list. Please try again.',
            });
        } finally {
            setIsRefreshing(false);
        }
    };

    const handleDeleteNode = async () => {
        if (!nodeToDelete) return;

        setIsDeleting(true);
        try {
            // const response = await apiConfig.deleteNode(nodeToDelete.id);
            // if (!response.payload) {
            //     throw new Error(`Failed to delete node: ${response.status}`);
            // }

            toast({
                title: 'Node Deleted',
                description: 'Node deleted successfully.',
            });

            // Refresh node data after deletion
            fetchDemoNodes();
        } catch (error) {
            console.error('Error deleting node:', error);
            toast({
                variant: 'destructive',
                title: 'Error Deleting Node',
                description: 'Failed to delete node. Please try again.',
            });
        } finally {
            setIsDeleting(false);
            setIsDeleteDialogOpen(false);
            setNodeToDelete(null);
        }
    };

    // Fetch demo nodes on component mount
    useEffect(() => {
        fetchDemoNodes();
        fetchNodeTiers();
    }, []);

    const fetchDemoNodes = async () => {
        setIsLoading(true);
        setError(null);
        try {
            // Assuming there's an API endpoint to get demo nodes specifically
            const response = await apiConfig.getMyNodes();
            if (!response.payload)
                throw new Error(
                    `Error fetching demo nodes: ${response.status}`
                );

            const data = response.payload.data;
            setDemoNodes(data);

            // Fetch stats for each node
            fetchAllNodeStats(data);
        } catch (err) {
            console.error('Failed to fetch demo nodes:', err);
            setError(
                err instanceof Error ? err.message : 'An unknown error occurred'
            );
            handleErrorApi(err);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchNodeTiers = async () => {
        try {
            const response = await apiConfig.getCurrentNodeTiers();
            if (!response.payload)
                throw new Error(
                    `Error fetching node tiers: ${response.status}`
                );

            // Filter to only include provider tiers
            const providerTiers = response.payload.data.filter(
                (tier) => tier.forProvider === true
            );
            console.log('providerTiers', providerTiers);

            setNodeTiers(providerTiers);

            // Filter nodes to only include those with provider tier IDs
            filterProviderNodes(providerTiers);
        } catch (err) {
            console.error('Failed to fetch node tiers:', err);
            handleErrorApi(err);
        }
    };

    // Filter nodes to only include provider nodes
    const filterProviderNodes = (providerTiers: NodeTierSchemaType[]) => {
        const providerTierIds = providerTiers.map((tier) => tier.id);
        const filteredNodes = demoNodes.filter((node) =>
            providerTierIds.includes(node.nodeTierId)
        );
        setProviderNodes(filteredNodes);
    };

    // Update provider nodes when demoNodes or nodeTiers change
    useEffect(() => {
        if (nodeTiers.length > 0) {
            filterProviderNodes(nodeTiers);
        }
    }, [demoNodes, nodeTiers]);

    const fetchAllNodeStats = async (nodes: NodeSchemaType[]) => {
        setIsLoadingStats(true);
        const statsMap: Record<string, DemoNodeStats> = {};

        try {
            // Fetch stats for each node in parallel
            await Promise.all(
                nodes.map(async (node) => {
                    try {
                        const response = await apiConfig.getResourceUsage(
                            node.id
                        );
                        if (!response.payload || !response.payload.data) return;

                        const usage = response.payload.data;

                        statsMap[node.id] = {
                            cpu: 0,
                            memory: 0,
                            requests: 0,
                            actualCpuMillicores: usage.totalCpuMillicores || 0,
                            actualMemoryMiB: usage.totalMemoryMiB || 0,
                        };
                    } catch (err) {
                        console.error(
                            `Failed to fetch stats for node ${node.id}:`,
                            err
                        );
                        statsMap[node.id] = { cpu: 0, memory: 0, requests: 0 };
                    }
                })
            );

            setNodeStats(statsMap);
        } catch (err) {
            console.error('Failed to fetch node stats:', err);
        } finally {
            setIsLoadingStats(false);
        }
    };

    const getApiNameById = (apiId: string) => {
        return apiId || 'Unknown API';
    };

    const getNodeTierById = (tierId: string) => {
        const tier = nodeTiers.find((tier) => tier.id === tierId);
        return tier ? tier.name : 'Unknown Tier';
    };

    const renderNodeCard = (node: NodeSchemaType) => {
        const stats = nodeStats[node.id] || { cpu: 0, memory: 0, requests: 0 };

        return (
            <Card key={node.id} className="h-full">
                <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-lg">
                                {node.name}
                            </CardTitle>
                            <CardDescription>
                                {node.apiId
                                    ? getApiNameById(node.apiId)
                                    : 'No API deployed'}
                            </CardDescription>
                        </div>
                        <Badge className={getNodeStateColor(node.state)}>
                            {node.state}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Resource Usage */}
                    <div className="space-y-2">
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm">CPU</span>
                                <span
                                    className={`text-xs ${getUsageColorClass(
                                        stats.cpu
                                    )}`}
                                >
                                    {stats.actualCpuMillicores
                                        ? `${stats.actualCpuMillicores}m`
                                        : '0m'}{' '}
                                    ({stats.cpu.toFixed(1)}%)
                                </span>
                            </div>
                            <Progress value={stats.cpu} className="h-1" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm">Memory</span>
                                <span
                                    className={`text-xs ${getUsageColorClass(
                                        stats.memory
                                    )}`}
                                >
                                    {stats.actualMemoryMiB
                                        ? `${stats.actualMemoryMiB.toFixed(
                                              0
                                          )}Mi`
                                        : '0Mi'}{' '}
                                    ({stats.memory.toFixed(1)}%)
                                </span>
                            </div>
                            <Progress value={stats.memory} className="h-1" />
                        </div>
                    </div>

                    {/* Node Details */}
                    <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                            <p className="text-muted-foreground">Tier</p>
                            <p>{getNodeTierById(node.nodeTierId)}</p>
                        </div>
                        <div>
                            <p className="text-muted-foreground">Created</p>
                            <p>{formatDate(node.createdAt)}</p>
                        </div>
                    </div>

                    {/* Endpoint if available */}
                    {node.subdomains && node.subdomains.length > 0 && (
                        <div className="text-sm">
                            <p className="text-muted-foreground">Endpoint</p>
                            <div className="flex items-center gap-1 mt-1">
                                <code className="text-xs bg-gray-100 px-2 py-1 rounded truncate flex-1">
                                    https://{node.subdomains[0]}
                                </code>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={() =>
                                        window.open(
                                            `https://${node.subdomains[0]}`,
                                            '_blank'
                                        )
                                    }
                                >
                                    <ExternalLink className="h-3 w-3" />
                                </Button>
                            </div>
                        </div>
                    )}
                </CardContent>
                <CardFooter className="flex justify-between pt-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                            setSelectedNode(node);
                            setNodeDetailsDialogOpen(true);
                        }}
                    >
                        Details
                    </Button>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <MoreVertical className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={() =>
                                    window.open(
                                        `https://${node.subdomains?.[0]}`,
                                        '_blank'
                                    )
                                }
                                disabled={
                                    !node.subdomains ||
                                    node.subdomains.length === 0
                                }
                            >
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Open Endpoint
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={() => handleRestartNode(node.id)}
                                disabled={
                                    isRestarting && restartingNodeId === node.id
                                }
                            >
                                <RotateCw className="h-4 w-4 mr-2" />
                                {isRestarting && restartingNodeId === node.id
                                    ? 'Restarting...'
                                    : 'Restart Node'}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onClick={() => {
                                    setNodeToDelete(node);
                                    setIsDeleteDialogOpen(true);
                                }}
                            >
                                <Trash className="h-4 w-4 mr-2" />
                                Delete Node
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </CardFooter>
            </Card>
        );
    };

    const renderGridView = () => {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {providerNodes.map((node) => renderNodeCard(node))}
            </div>
        );
    };

    const renderTableView = () => {
        return (
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[200px]">Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>API</TableHead>
                            <TableHead>CPU</TableHead>
                            <TableHead>Memory</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className="text-right">
                                Actions
                            </TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {providerNodes.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={7}
                                    className="h-24 text-center"
                                >
                                    No provider nodes found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            providerNodes.map((node) => {
                                const stats = nodeStats[node.id] || {
                                    cpu: 0,
                                    memory: 0,
                                    requests: 0,
                                };

                                return (
                                    <TableRow key={node.id}>
                                        <TableCell className="font-medium">
                                            {node.name}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                className={getNodeStateColor(
                                                    node.state
                                                )}
                                            >
                                                {node.state}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {node.apiId
                                                ? getApiNameById(node.apiId)
                                                : '—'}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Progress
                                                    value={stats.cpu}
                                                    className="h-2 w-16"
                                                />
                                                <span className="text-xs">
                                                    {stats.cpu.toFixed(1)}%
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Progress
                                                    value={stats.memory}
                                                    className="h-2 w-16"
                                                />
                                                <span className="text-xs">
                                                    {stats.memory.toFixed(1)}%
                                                </span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {formatDate(node.createdAt)}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                    >
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem
                                                        onClick={() => {
                                                            setSelectedNode(
                                                                node
                                                            );
                                                            setNodeDetailsDialogOpen(
                                                                true
                                                            );
                                                        }}
                                                    >
                                                        View Details
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        onClick={() =>
                                                            window.open(
                                                                `https://${node.subdomains?.[0]}`,
                                                                '_blank'
                                                            )
                                                        }
                                                        disabled={
                                                            !node.subdomains ||
                                                            node.subdomains
                                                                .length === 0
                                                        }
                                                    >
                                                        <ExternalLink className="h-4 w-4 mr-2" />
                                                        Open Endpoint
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        onClick={() =>
                                                            handleRestartNode(
                                                                node.id
                                                            )
                                                        }
                                                        disabled={
                                                            isRestarting &&
                                                            restartingNodeId ===
                                                                node.id
                                                        }
                                                    >
                                                        <RotateCw className="h-4 w-4 mr-2" />
                                                        {isRestarting &&
                                                        restartingNodeId ===
                                                            node.id
                                                            ? 'Restarting...'
                                                            : 'Restart Node'}
                                                    </DropdownMenuItem>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem
                                                        className="text-destructive focus:text-destructive"
                                                        onClick={() => {
                                                            setNodeToDelete(
                                                                node
                                                            );
                                                            setIsDeleteDialogOpen(
                                                                true
                                                            );
                                                        }}
                                                    >
                                                        <Trash className="h-4 w-4 mr-2" />
                                                        Delete Node
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </div>
        );
    };

    const renderNodeDetails = () => {
        if (!selectedNode) return null;

        const stats = nodeStats[selectedNode.id] || {
            cpu: 0,
            memory: 0,
            requests: 0,
        };

        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">
                            {selectedNode.name}
                        </h2>
                        <p className="text-muted-foreground">
                            {selectedNode.apiId
                                ? getApiNameById(selectedNode.apiId)
                                : 'No API deployed'}
                        </p>
                    </div>
                    <Badge className={getNodeStateColor(selectedNode.state)}>
                        {selectedNode.state}
                    </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Node Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Node Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Node ID
                                    </p>
                                    <p className="font-medium">
                                        {selectedNode.id}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Tier
                                    </p>
                                    <p className="font-medium">
                                        {getNodeTierById(
                                            selectedNode.nodeTierId
                                        )}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Created
                                    </p>
                                    <p className="font-medium">
                                        {formatDate(selectedNode.createdAt)}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Expires
                                    </p>
                                    <p className="font-medium">
                                        {formatDate(selectedNode.outdateAt)}
                                    </p>
                                </div>
                            </div>

                            {selectedNode.subdomains &&
                                selectedNode.subdomains.length > 0 && (
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Endpoints
                                        </p>
                                        {selectedNode.subdomains.map(
                                            (subdomain, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center justify-between mt-1 bg-muted p-2 rounded-md"
                                                >
                                                    <code className="text-xs">
                                                        https://{subdomain}
                                                    </code>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() =>
                                                            window.open(
                                                                `https://${subdomain}`,
                                                                '_blank'
                                                            )
                                                        }
                                                    >
                                                        <ExternalLink className="h-4 w-4 mr-2" />
                                                        Open
                                                    </Button>
                                                </div>
                                            )
                                        )}
                                    </div>
                                )}

                            {selectedNode.apiKey && (
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        API Key
                                    </p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <code className="text-xs bg-muted p-2 rounded w-full overflow-x-auto">
                                            {selectedNode.apiKey}
                                        </code>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => {
                                                navigator.clipboard.writeText(
                                                    selectedNode.apiKey || ''
                                                );
                                                toast({
                                                    title: 'Copied',
                                                    description:
                                                        'API key copied to clipboard',
                                                });
                                            }}
                                        >
                                            Copy
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Resource Usage */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Resource Usage</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium">
                                        CPU Usage
                                    </span>
                                    <span
                                        className={getUsageColorClass(
                                            stats.cpu
                                        )}
                                    >
                                        {stats.actualCpuMillicores
                                            ? `${stats.actualCpuMillicores}m`
                                            : '0m'}{' '}
                                        ({stats.cpu.toFixed(1)}%)
                                    </span>
                                </div>
                                <Progress value={stats.cpu} className="h-2" />
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-medium">
                                        Memory Usage
                                    </span>
                                    <span
                                        className={getUsageColorClass(
                                            stats.memory
                                        )}
                                    >
                                        {stats.actualMemoryMiB
                                            ? `${stats.actualMemoryMiB.toFixed(
                                                  0
                                              )}Mi`
                                            : '0Mi'}{' '}
                                        ({stats.memory.toFixed(1)}
                                        %)
                                    </span>
                                </div>
                                <Progress
                                    value={stats.memory}
                                    className="h-2"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-4">
                                <div className="bg-muted p-4 rounded-md text-center">
                                    <p className="text-2xl font-bold">
                                        {stats.requests.toLocaleString()}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Total Requests
                                    </p>
                                </div>
                                <div className="bg-muted p-4 rounded-md text-center">
                                    <p className="text-2xl font-bold">
                                        {Math.floor(
                                            (new Date(
                                                selectedNode.outdateAt
                                            ).getTime() -
                                                new Date().getTime()) /
                                                (1000 * 60 * 60 * 24)
                                        )}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Days Remaining
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="flex justify-end gap-2">
                    <Button
                        variant="outline"
                        onClick={() => handleRestartNode(selectedNode.id)}
                        disabled={
                            isRestarting && restartingNodeId === selectedNode.id
                        }
                    >
                        <RotateCw className="h-4 w-4 mr-2" />
                        {isRestarting && restartingNodeId === selectedNode.id
                            ? 'Restarting...'
                            : 'Restart Node'}
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={() => {
                            setNodeToDelete(selectedNode);
                            setIsDeleteDialogOpen(true);
                        }}
                    >
                        <Trash className="h-4 w-4 mr-2" />
                        Delete Node
                    </Button>
                </div>
            </div>
        );
    };

    // Loading skeleton for the grid view
    const renderLoadingSkeleton = () => {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Card key={i} className="h-full">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <div>
                                    <Skeleton className="h-6 w-32 mb-2" />
                                    <Skeleton className="h-4 w-24" />
                                </div>
                                <Skeleton className="h-5 w-16" />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <Skeleton className="h-4 w-8" />
                                        <Skeleton className="h-4 w-16" />
                                    </div>
                                    <Skeleton className="h-2 w-full" />
                                </div>
                                <div>
                                    <div className="flex justify-between items-center mb-1">
                                        <Skeleton className="h-4 w-12" />
                                        <Skeleton className="h-4 w-16" />
                                    </div>
                                    <Skeleton className="h-2 w-full" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <div>
                                    <Skeleton className="h-3 w-8 mb-1" />
                                    <Skeleton className="h-4 w-16" />
                                </div>
                                <div>
                                    <Skeleton className="h-3 w-12 mb-1" />
                                    <Skeleton className="h-4 w-20" />
                                </div>
                            </div>

                            <div>
                                <Skeleton className="h-3 w-14 mb-1" />
                                <Skeleton className="h-6 w-full" />
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between pt-2">
                            <Skeleton className="h-8 w-16" />
                            <Skeleton className="h-8 w-8" />
                        </CardFooter>
                    </Card>
                ))}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            {/* Header with view toggle and refresh */}
            <div className="flex justify-end gap-2">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() =>
                        setViewMode(viewMode === 'grid' ? 'table' : 'grid')
                    }
                >
                    {viewMode === 'grid' ? (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect
                                x="3"
                                y="3"
                                width="18"
                                height="18"
                                rx="2"
                                ry="2"
                            />
                            <line x1="3" y1="9" x2="21" y2="9" />
                            <line x1="3" y1="15" x2="21" y2="15" />
                            <line x1="9" y1="3" x2="9" y2="21" />
                            <line x1="15" y1="3" x2="15" y2="21" />
                        </svg>
                    ) : (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <rect x="3" y="3" width="7" height="7" />
                            <rect x="14" y="3" width="7" height="7" />
                            <rect x="14" y="14" width="7" height="7" />
                            <rect x="3" y="14" width="7" height="7" />
                        </svg>
                    )}
                </Button>
                <Button
                    variant="outline"
                    onClick={handleRefresh}
                    disabled={isRefreshing}
                >
                    {isRefreshing ? (
                        <>
                            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                            Refreshing...
                        </>
                    ) : (
                        <>
                            <RefreshCw className="mr-2 h-4 w-4" />
                            Refresh
                        </>
                    )}
                </Button>
            </div>

            {/* Content */}
            {error ? (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            ) : isLoading ? (
                renderLoadingSkeleton()
            ) : providerNodes.length === 0 ? (
                <div className="text-center py-12 border rounded-lg bg-muted/20">
                    <Server className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium mb-2">
                        No provider nodes found
                    </h3>
                    <p className="text-muted-foreground mb-6">
                        No provider nodes are currently available
                    </p>
                </div>
            ) : (
                <Tabs defaultValue="all" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="all">
                            All Provider Nodes ({providerNodes.length})
                        </TabsTrigger>
                        <TabsTrigger value="active">
                            Active (
                            {
                                providerNodes.filter(
                                    (n) => n.state.toLowerCase() === 'active'
                                ).length
                            }
                            )
                        </TabsTrigger>
                        <TabsTrigger value="inactive">
                            Inactive (
                            {
                                providerNodes.filter(
                                    (n) => n.state.toLowerCase() === 'inactive'
                                ).length
                            }
                            )
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="all" className="space-y-4">
                        {viewMode === 'grid'
                            ? renderGridView()
                            : renderTableView()}
                    </TabsContent>

                    <TabsContent value="active" className="space-y-4">
                        {viewMode === 'grid' ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {providerNodes
                                    .filter(
                                        (node) =>
                                            node.state.toLowerCase() ===
                                            'active'
                                    )
                                    .map((node) => renderNodeCard(node))}
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[200px]">
                                                Name
                                            </TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>API</TableHead>
                                            <TableHead>CPU</TableHead>
                                            <TableHead>Memory</TableHead>
                                            <TableHead>Created</TableHead>
                                            <TableHead className="text-right">
                                                Actions
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {providerNodes
                                            .filter(
                                                (node) =>
                                                    node.state.toLowerCase() ===
                                                    'active'
                                            )
                                            .map((node) => {
                                                const stats = nodeStats[
                                                    node.id
                                                ] || {
                                                    cpu: 0,
                                                    memory: 0,
                                                    requests: 0,
                                                };

                                                return (
                                                    <TableRow key={node.id}>
                                                        <TableCell className="font-medium">
                                                            {node.name}
                                                        </TableCell>
                                                        <TableCell>
                                                            <Badge
                                                                className={getNodeStateColor(
                                                                    node.state
                                                                )}
                                                            >
                                                                {node.state}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell>
                                                            {node.apiId
                                                                ? getApiNameById(
                                                                      node.apiId
                                                                  )
                                                                : '—'}
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex items-center gap-2">
                                                                <Progress
                                                                    value={
                                                                        stats.cpu
                                                                    }
                                                                    className="h-2 w-16"
                                                                />
                                                                <span className="text-xs">
                                                                    {stats.cpu.toFixed(
                                                                        1
                                                                    )}
                                                                    %
                                                                </span>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex items-center gap-2">
                                                                <Progress
                                                                    value={
                                                                        stats.memory
                                                                    }
                                                                    className="h-2 w-16"
                                                                />
                                                                <span className="text-xs">
                                                                    {stats.memory.toFixed(
                                                                        1
                                                                    )}
                                                                    %
                                                                </span>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            {formatDate(
                                                                node.createdAt
                                                            )}
                                                        </TableCell>
                                                        <TableCell className="text-right">
                                                            <DropdownMenu>
                                                                <DropdownMenuTrigger
                                                                    asChild
                                                                >
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="icon"
                                                                    >
                                                                        <MoreVertical className="h-4 w-4" />
                                                                    </Button>
                                                                </DropdownMenuTrigger>
                                                                <DropdownMenuContent align="end">
                                                                    <DropdownMenuItem
                                                                        onClick={() => {
                                                                            setSelectedNode(
                                                                                node
                                                                            );
                                                                            setNodeDetailsDialogOpen(
                                                                                true
                                                                            );
                                                                        }}
                                                                    >
                                                                        View
                                                                        Details
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuItem
                                                                        onClick={() =>
                                                                            window.open(
                                                                                `https://${node.subdomains?.[0]}`,
                                                                                '_blank'
                                                                            )
                                                                        }
                                                                        disabled={
                                                                            !node.subdomains ||
                                                                            node
                                                                                .subdomains
                                                                                .length ===
                                                                                0
                                                                        }
                                                                    >
                                                                        <ExternalLink className="h-4 w-4 mr-2" />
                                                                        Open
                                                                        Endpoint
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuItem
                                                                        onClick={() =>
                                                                            handleRestartNode(
                                                                                node.id
                                                                            )
                                                                        }
                                                                        disabled={
                                                                            isRestarting &&
                                                                            restartingNodeId ===
                                                                                node.id
                                                                        }
                                                                    >
                                                                        <RotateCw className="h-4 w-4 mr-2" />
                                                                        {isRestarting &&
                                                                        restartingNodeId ===
                                                                            node.id
                                                                            ? 'Restarting...'
                                                                            : 'Restart Node'}
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuSeparator />
                                                                    <DropdownMenuItem
                                                                        className="text-destructive focus:text-destructive"
                                                                        onClick={() => {
                                                                            setNodeToDelete(
                                                                                node
                                                                            );
                                                                            setIsDeleteDialogOpen(
                                                                                true
                                                                            );
                                                                        }}
                                                                    >
                                                                        <Trash className="h-4 w-4 mr-2" />
                                                                        Delete
                                                                        Node
                                                                    </DropdownMenuItem>
                                                                </DropdownMenuContent>
                                                            </DropdownMenu>
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="inactive" className="space-y-4">
                        {viewMode === 'grid' ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {providerNodes
                                    .filter(
                                        (node) =>
                                            node.state.toLowerCase() ===
                                            'inactive'
                                    )
                                    .map((node) => renderNodeCard(node))}
                            </div>
                        ) : (
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[200px]">
                                                Name
                                            </TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead>API</TableHead>
                                            <TableHead>CPU</TableHead>
                                            <TableHead>Memory</TableHead>
                                            <TableHead>Created</TableHead>
                                            <TableHead className="text-right">
                                                Actions
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {providerNodes
                                            .filter(
                                                (node) =>
                                                    node.state.toLowerCase() ===
                                                    'inactive'
                                            )
                                            .map((node) => {
                                                const stats = nodeStats[
                                                    node.id
                                                ] || {
                                                    cpu: 0,
                                                    memory: 0,
                                                    requests: 0,
                                                };

                                                return (
                                                    <TableRow key={node.id}>
                                                        <TableCell className="font-medium">
                                                            {node.name}
                                                        </TableCell>
                                                        <TableCell>
                                                            <Badge
                                                                className={getNodeStateColor(
                                                                    node.state
                                                                )}
                                                            >
                                                                {node.state}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell>
                                                            {node.apiId
                                                                ? getApiNameById(
                                                                      node.apiId
                                                                  )
                                                                : '—'}
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex items-center gap-2">
                                                                <Progress
                                                                    value={
                                                                        stats.cpu
                                                                    }
                                                                    className="h-2 w-16"
                                                                />
                                                                <span className="text-xs">
                                                                    {stats.cpu.toFixed(
                                                                        1
                                                                    )}
                                                                    %
                                                                </span>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            <div className="flex items-center gap-2">
                                                                <Progress
                                                                    value={
                                                                        stats.memory
                                                                    }
                                                                    className="h-2 w-16"
                                                                />
                                                                <span className="text-xs">
                                                                    {stats.memory.toFixed(
                                                                        1
                                                                    )}
                                                                    %
                                                                </span>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell>
                                                            {formatDate(
                                                                node.createdAt
                                                            )}
                                                        </TableCell>
                                                        <TableCell className="text-right">
                                                            <DropdownMenu>
                                                                <DropdownMenuTrigger
                                                                    asChild
                                                                >
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="icon"
                                                                    >
                                                                        <MoreVertical className="h-4 w-4" />
                                                                    </Button>
                                                                </DropdownMenuTrigger>
                                                                <DropdownMenuContent align="end">
                                                                    <DropdownMenuItem
                                                                        onClick={() => {
                                                                            setSelectedNode(
                                                                                node
                                                                            );
                                                                            setNodeDetailsDialogOpen(
                                                                                true
                                                                            );
                                                                        }}
                                                                    >
                                                                        View
                                                                        Details
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuItem
                                                                        onClick={() =>
                                                                            handleRestartNode(
                                                                                node.id
                                                                            )
                                                                        }
                                                                        disabled={
                                                                            isRestarting &&
                                                                            restartingNodeId ===
                                                                                node.id
                                                                        }
                                                                    >
                                                                        <RotateCw className="h-4 w-4 mr-2" />
                                                                        {isRestarting &&
                                                                        restartingNodeId ===
                                                                            node.id
                                                                            ? 'Restarting...'
                                                                            : 'Restart Node'}
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuSeparator />
                                                                    <DropdownMenuItem
                                                                        className="text-destructive focus:text-destructive"
                                                                        onClick={() => {
                                                                            setNodeToDelete(
                                                                                node
                                                                            );
                                                                            setIsDeleteDialogOpen(
                                                                                true
                                                                            );
                                                                        }}
                                                                    >
                                                                        <Trash className="h-4 w-4 mr-2" />
                                                                        Delete
                                                                        Node
                                                                    </DropdownMenuItem>
                                                                </DropdownMenuContent>
                                                            </DropdownMenu>
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            })}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            )}

            {/* Node Details Dialog */}
            <Dialog
                open={nodeDetailsDialogOpen}
                onOpenChange={setNodeDetailsDialogOpen}
            >
                <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Demo Node Details</DialogTitle>
                        <DialogDescription>
                            Detailed information about this demo node.
                        </DialogDescription>
                    </DialogHeader>

                    {renderNodeDetails()}
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <AlertDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete Demo Node</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete this demo node? This
                            action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isDeleting}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDeleteNode}
                            disabled={isDeleting}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            {isDeleting ? 'Deleting...' : 'Delete'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
