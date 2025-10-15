// // // import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
// // // import { Progress } from '@/components/ui/progress';
// // // import { Button } from '@/components/ui/button';
// // // import { Badge } from '@/components/ui/badge';
// // // import {
// // //     Server,
// // //     Cpu,
// // //     MemoryStickIcon as Memory,
// // //     Activity,
// // //     ArrowUpRight,
// // //     HardDrive,
// // //     Clock,
// // // } from 'lucide-react';
// // // import type { NodeStats } from '@/types';
// // // import {
// // //     NodeSchemaType,
// // //     NodeTierSchemaType,
// // // } from '@/validation/nodetierSchema';
// // // import { Skeleton } from '../ui/skeleton';

// // // interface NodeStatisticsProps {
// // //     node: NodeSchemaType;
// // //     nodeStats: NodeStats;
// // //     nodeTier?: NodeTierSchemaType | undefined;
// // //     timeRange: string;
// // //     onTimeRangeChange: (range: string) => void;
// // //     isLoading?: boolean;
// // // }

// // // export function NodeStatistics({
// // //     node,
// // //     nodeStats,
// // //     nodeTier,
// // //     // timeRange,
// // //     // onTimeRangeChange,
// // //     isLoading = false,
// // // }: NodeStatisticsProps) {
// // //     // Format date for
// // //     // console.log('nodetier', nodeTier);

// // //     // console.log('node statistics', nodeStats);

// // //     const formatDate = (dateString: string) => {
// // //         const date = new Date(dateString);
// // //         return new Intl.DateTimeFormat('en-US', {
// // //             year: 'numeric',
// // //             month: 'short',
// // //             day: 'numeric',
// // //         }).format(date);
// // //     };

// // //     // Calculate days remaining until expiration
// // //     const getDaysRemaining = (outdateAt: string) => {
// // //         const today = new Date();
// // //         const expiration = new Date(outdateAt);
// // //         const diffTime = expiration.getTime() - today.getTime();
// // //         const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
// // //         return diffDays;
// // //     };

// // //     // Get badge variant based on state
// // //     const getStateBadge = (state: string) => {
// // //         switch (state.toLowerCase()) {
// // //             case 'active':
// // //                 return (
// // //                     <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
// // //                         Active
// // //                     </Badge>
// // //                 );
// // //             case 'inactive':
// // //                 return (
// // //                     <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">
// // //                         Inactive
// // //                     </Badge>
// // //                 );
// // //             case 'pending':
// // //                 return (
// // //                     <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
// // //                         Pending
// // //                     </Badge>
// // //                 );
// // //             case 'error':
// // //                 return (
// // //                     <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
// // //                         Error
// // //                     </Badge>
// // //                 );
// // //             default:
// // //                 return <Badge variant="outline">{state}</Badge>;
// // //         }
// // //     };
// // //     const getUsageColorClass = (percentage: number) => {
// // //         if (percentage >= 80) return 'text-red-600';
// // //         if (percentage >= 60) return 'text-amber-600';
// // //         return 'text-green-600';
// // //     };
// // //     return (
// // //         <div className="space-y-6">
// // //             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// // //                 {/* Node Information Card */}
// // //                 <Card className="h-[400px]">
// // //                     <CardHeader className="pb-2">
// // //                         <CardTitle className="text-lg flex items-center">
// // //                             <Server className="h-5 w-5 mr-2 text-gray-500" />
// // //                             Node Information
// // //                         </CardTitle>
// // //                     </CardHeader>
// // //                     <CardContent className="space-y-4">
// // //                         {/* Basic Info */}
// // //                         <div className="grid grid-cols-2 gap-2">
// // //                             <div>
// // //                                 <p className="text-sm text-gray-500">Tier</p>
// // //                                 <p className="font-medium">
// // //                                     {nodeTier?.name || 'Unknown'}
// // //                                 </p>
// // //                             </div>

// // //                             <div>
// // //                                 <p className="text-sm text-gray-500">Status</p>
// // //                                 <p className="font-medium">
// // //                                     {getStateBadge(node.state)}
// // //                                 </p>
// // //                             </div>
// // //                             <div>
// // //                                 <p className="text-sm text-gray-500">
// // //                                     CPU Limit
// // //                                 </p>
// // //                                 <p className="font-medium">
// // //                                     {nodeTier?.limitsCpu || 'N/A'}
// // //                                 </p>
// // //                             </div>
// // //                             <div>
// // //                                 <p className="text-sm text-gray-500">Max Pod</p>
// // //                                 <p className="font-medium">
// // //                                     {nodeTier?.maxPod || 'N/A'}
// // //                                 </p>
// // //                             </div>
// // //                             <div>
// // //                                 <p className="text-sm text-gray-500">
// // //                                     Memory Limit
// // //                                 </p>
// // //                                 <p className="font-medium">
// // //                                     {nodeTier?.limitsMemory || 'N/A'}
// // //                                 </p>
// // //                             </div>
// // //                         </div>

// // //                         {/* Dates */}
// // //                         <div>
// // //                             <p className="text-sm text-gray-500">Created</p>
// // //                             <p className="font-medium">
// // //                                 {formatDate(node.createdAt)}
// // //                             </p>
// // //                         </div>
// // //                         <div>
// // //                             <p className="text-sm text-gray-500">Expires</p>
// // //                             <div className="flex items-center gap-2">
// // //                                 <p className="font-medium">
// // //                                     {formatDate(node.outdateAt)}
// // //                                 </p>
// // //                                 <Badge
// // //                                     variant="outline"
// // //                                     className={
// // //                                         getDaysRemaining(node.outdateAt) <= 7
// // //                                             ? 'bg-red-50 text-red-800 border-red-200'
// // //                                             : 'bg-blue-50 text-blue-800 border-blue-200'
// // //                                     }
// // //                                 >
// // //                                     {getDaysRemaining(node.outdateAt)} days left
// // //                                 </Badge>
// // //                             </div>
// // //                         </div>

// // //                         {/* Node ID */}
// // //                         <div>
// // //                             <p className="text-sm text-gray-500">Node ID</p>
// // //                             <p className="font-medium truncate" title={node.id}>
// // //                                 {node.id.substring(0, 8)}...
// // //                             </p>
// // //                         </div>
// // //                     </CardContent>
// // //                 </Card>

// // //                 {/* Resource Usage Card */}

// // //                 <Card>
// // //                     <CardHeader className="pb-2">
// // //                         <CardTitle className="text-lg flex items-center">
// // //                             <HardDrive className="h-5 w-5 mr-2 text-gray-500" />
// // //                             Resource Usage
// // //                             {isLoading && (
// // //                                 <Skeleton className="h-4 w-4 rounded-full ml-2 animate-pulse" />
// // //                             )}
// // //                         </CardTitle>
// // //                     </CardHeader>
// // //                     <CardContent className="space-y-4">
// // //                         <div>
// // //                             <div className="flex justify-between items-center mb-1">
// // //                                 <div className="flex items-center">
// // //                                     <Cpu className="h-4 w-4 mr-1 text-gray-500" />
// // //                                     <p className="text-sm font-medium">CPU</p>
// // //                                 </div>
// // //                                 {isLoading ? (
// // //                                     <Skeleton className="h-4 w-12" />
// // //                                 ) : (
// // //                                     <p
// // //                                         className={`text-sm ${getUsageColorClass(
// // //                                             nodeStats.cpu
// // //                                         )}`}
// // //                                     >
// // //                                         {nodeStats.cpu.toFixed(2)}%
// // //                                     </p>
// // //                                 )}
// // //                             </div>
// // //                             {isLoading ? (
// // //                                 <Skeleton className="h-2 w-full" />
// // //                             ) : (
// // //                                 <Progress
// // //                                     value={nodeStats.cpu}
// // //                                     className="h-2"
// // //                                 />
// // //                             )}
// // //                         </div>

// // //                         <div>
// // //                             <div className="flex justify-between items-center mb-1">
// // //                                 <div className="flex items-center">
// // //                                     <Memory className="h-4 w-4 mr-1 text-gray-500" />
// // //                                     <p className="text-sm font-medium">
// // //                                         Memory
// // //                                     </p>
// // //                                 </div>
// // //                                 {isLoading ? (
// // //                                     <Skeleton className="h-4 w-12" />
// // //                                 ) : (
// // //                                     <p
// // //                                         className={`text-sm ${getUsageColorClass(
// // //                                             nodeStats.memory
// // //                                         )}`}
// // //                                     >
// // //                                         {nodeStats.memory.toFixed(2)}%
// // //                                     </p>
// // //                                 )}
// // //                             </div>
// // //                             {isLoading ? (
// // //                                 <Skeleton className="h-2 w-full" />
// // //                             ) : (
// // //                                 <Progress
// // //                                     value={nodeStats.memory}
// // //                                     className="h-2"
// // //                                 />
// // //                             )}
// // //                         </div>

// // //                         <div className="pt-2">
// // //                             <p className="text-xs text-gray-500 flex items-center">
// // //                                 <Clock className="h-3 w-3 mr-1" />
// // //                                 Last updated: {new Date().toLocaleTimeString()}
// // //                             </p>
// // //                         </div>
// // //                     </CardContent>
// // //                 </Card>

// // //                 {/* Usage Statistics Card */}
// // //                 <Card>
// // //                     <CardHeader className="pb-2">
// // //                         <CardTitle className="text-lg flex items-center">
// // //                             <Activity className="h-5 w-5 mr-2 text-gray-500" />
// // //                             Usage Statistics
// // //                         </CardTitle>
// // //                     </CardHeader>
// // //                     <CardContent className="space-y-4">
// // //                         <div className="text-center py-4">
// // //                             <p className="text-3xl font-bold">
// // //                                 {nodeStats.requests.toLocaleString()}
// // //                             </p>
// // //                             <p className="text-sm text-gray-500">
// // //                                 API Requests Today
// // //                             </p>
// // //                         </div>

// // //                         <div className="grid grid-cols-2 gap-4 text-center">
// // //                             <div className="bg-gray-50 p-3 rounded-md">
// // //                                 <p className="text-lg font-medium">
// // //                                     {node.apiConfig?.length || 0}
// // //                                 </p>
// // //                                 <p className="text-sm text-gray-500">
// // //                                     Deployed APIs
// // //                                 </p>
// // //                             </div>
// // //                             <div className="bg-gray-50 p-3 rounded-md">
// // //                                 <p className="text-lg font-medium">
// // //                                     {getDaysRemaining(node.outdateAt)}
// // //                                 </p>
// // //                                 <p className="text-sm text-gray-500">
// // //                                     Days Remaining
// // //                                 </p>
// // //                             </div>
// // //                         </div>

// // //                         <div className="flex justify-center">
// // //                             <Button
// // //                                 variant="outline"
// // //                                 size="sm"
// // //                                 className="w-full"
// // //                             >
// // //                                 <ArrowUpRight className="h-4 w-4 mr-2" />
// // //                                 View Detailed Analytics
// // //                             </Button>
// // //                         </div>
// // //                     </CardContent>
// // //                 </Card>
// // //             </div>
// // //         </div>
// // //     );
// // // }
// // import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
// // import { Progress } from '@/components/ui/progress';
// // import { Button } from '@/components/ui/button';
// // import { Badge } from '@/components/ui/badge';
// // import {
// //     Server,
// //     Cpu,
// //     MemoryStickIcon as Memory,
// //     Activity,
// //     ArrowUpRight,
// //     HardDrive,
// //     Clock,
// // } from 'lucide-react';
// // import { Skeleton } from '../ui/skeleton';
// // import {
// //     NodeSchemaType,
// //     NodeTierSchemaType,
// //     ResourceQuotaSchemaType,
// // } from '@/validation/nodetierSchema';
// // import { NodeStats } from '@/types';
// // import {
// //     cn,
// //     formatDate,
// //     getDaysRemaining,
// //     getNodeStateColor,
// //     getUsageColorClass,
// // } from '@/lib/utils';

// // interface NodeStatisticsProps {
// //     node: NodeSchemaType;
// //     nodeStats: NodeStats;
// //     nodeTier?: NodeTierSchemaType | undefined;
// //     resourceQuota?: ResourceQuotaSchemaType | null;
// //     timeRange: string;
// //     onTimeRangeChange: (range: string) => void;
// //     isLoading?: boolean;
// // }

// // export function NodeStatistics({
// //     node,
// //     nodeStats,
// //     nodeTier,
// //     resourceQuota,
// //     isLoading = false,
// // }: NodeStatisticsProps) {
// //     console.log('nodeTier', nodeTier);

// //     return (
// //         <div className="space-y-6">
// //             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //                 {/* Node Information */}
// //                 <Card className="h-[400px]">
// //                     <CardHeader className="pb-2">
// //                         <CardTitle className="text-lg flex items-center">
// //                             <Server className="h-5 w-5 mr-2 text-gray-500" />
// //                             Node Information
// //                         </CardTitle>
// //                     </CardHeader>
// //                     <CardContent className="space-y-4">
// //                         <div className="grid grid-cols-2 gap-2">
// //                             <div>
// //                                 <p className="text-sm text-gray-500">Tier</p>
// //                                 <p className="font-medium">
// //                                     {nodeTier?.name || 'Unknown'}
// //                                 </p>
// //                             </div>
// //                             <div>
// //                                 <p className="text-sm text-gray-500">Status</p>

// //                                 <Badge
// //                                     className={cn(
// //                                         'ml-auto',
// //                                         getNodeStateColor(node.state)
// //                                     )}
// //                                 >
// //                                     {node.state}
// //                                 </Badge>
// //                             </div>
// //                             <div>
// //                                 <p className="text-sm text-gray-500">
// //                                     CPU Limit
// //                                 </p>
// //                                 <p className="font-medium">
// //                                     {resourceQuota?.hardLimits['limits.cpu'] ||
// //                                         nodeTier?.limitsCpu ||
// //                                         'N/A'}
// //                                 </p>
// //                             </div>
// //                             <div>
// //                                 <p className="text-sm text-gray-500">
// //                                     Max Pods
// //                                 </p>
// //                                 <p className="font-medium">
// //                                     {resourceQuota?.hardLimits.pods ||
// //                                         nodeTier?.maxPod ||
// //                                         'N/A'}
// //                                 </p>
// //                             </div>
// //                             <div>
// //                                 <p className="text-sm text-gray-500">
// //                                     Memory Limit
// //                                 </p>
// //                                 <p className="font-medium">
// //                                     {resourceQuota?.hardLimits[
// //                                         'limits.memory'
// //                                     ] ||
// //                                         nodeTier?.limitsMemory ||
// //                                         'N/A'}
// //                                 </p>
// //                             </div>
// //                         </div>
// //                         <div>
// //                             <p className="text-sm text-gray-500">
// //                                 Created Date
// //                             </p>
// //                             <p className="font-medium">
// //                                 {formatDate(node.createdAt)}
// //                             </p>
// //                         </div>
// //                         <div>
// //                             <p className="text-sm text-gray-500">
// //                                 Expiration Date
// //                             </p>
// //                             <div className="flex items-center gap-2">
// //                                 <p className="font-medium">
// //                                     {formatDate(node.outdateAt)}
// //                                 </p>
// //                                 <Badge
// //                                     variant="outline"
// //                                     className={
// //                                         getDaysRemaining(node.outdateAt) <= 7
// //                                             ? 'bg-red-50 text-red-800 border-red-200'
// //                                             : 'bg-blue-50 text-blue-800 border-blue-200'
// //                                     }
// //                                 >
// //                                     {getDaysRemaining(node.outdateAt)} days
// //                                     remaining
// //                                 </Badge>
// //                             </div>
// //                         </div>
// //                         <div>
// //                             <p className="text-sm text-gray-500">Node ID</p>
// //                             <p className="font-medium truncate" title={node.id}>
// //                                 {node.id.substring(0, 8)}...
// //                             </p>
// //                         </div>
// //                     </CardContent>
// //                 </Card>

// //                 {/* Resource Usage */}
// //                 <Card>
// //                     <CardHeader className="pb-2">
// //                         <CardTitle className="text-lg flex items-center">
// //                             <HardDrive className="h-5 w-5 mr-2 text-gray-500" />
// //                             Resource Usage
// //                             {isLoading && (
// //                                 <Skeleton className="h-4 w-4 rounded-full ml-2 animate-pulse" />
// //                             )}
// //                         </CardTitle>
// //                     </CardHeader>
// //                     <CardContent className="space-y-4">
// //                         <div>
// //                             <div className="flex justify-between items-center mb-1">
// //                                 <div className="flex items-center">
// //                                     <Cpu className="h-4 w-4 mr-1 text-gray-500" />
// //                                     <p className="text-sm font-medium">CPU</p>
// //                                 </div>
// //                                 {isLoading || !resourceQuota ? (
// //                                     <Skeleton className="h-4 w-12" />
// //                                 ) : (
// //                                     <p
// //                                         className={`text-sm ${getUsageColorClass(
// //                                             nodeStats.cpu
// //                                         )}`}
// //                                     >
// //                                         {
// //                                             resourceQuota.usedResources[
// //                                                 'limits.cpu'
// //                                             ]
// //                                         }{' '}
// //                                         /{' '}
// //                                         {resourceQuota.hardLimits['limits.cpu']}{' '}
// //                                         ({nodeStats.cpu.toFixed(2)}%)
// //                                     </p>
// //                                 )}
// //                             </div>
// //                             {isLoading || !resourceQuota ? (
// //                                 <Skeleton className="h-2 w-full" />
// //                             ) : (
// //                                 <Progress
// //                                     value={nodeStats.cpu}
// //                                     className="h-2"
// //                                 />
// //                             )}
// //                         </div>
// //                         <div>
// //                             <div className="flex justify-between items-center mb-1">
// //                                 <div className="flex items-center">
// //                                     <Memory className="h-4 w-4 mr-1 text-gray-500" />
// //                                     <p className="text-sm font-medium">
// //                                         Memory
// //                                     </p>
// //                                 </div>
// //                                 {isLoading || !resourceQuota ? (
// //                                     <Skeleton className="h-4 w-12" />
// //                                 ) : (
// //                                     <p
// //                                         className={`text-sm ${getUsageColorClass(
// //                                             nodeStats.memory
// //                                         )}`}
// //                                     >
// //                                         {
// //                                             resourceQuota.usedResources[
// //                                                 'limits.memory'
// //                                             ]
// //                                         }{' '}
// //                                         /{' '}
// //                                         {
// //                                             resourceQuota.hardLimits[
// //                                                 'limits.memory'
// //                                             ]
// //                                         }{' '}
// //                                         ({nodeStats.memory.toFixed(2)}%)
// //                                     </p>
// //                                 )}
// //                             </div>
// //                             {isLoading || !resourceQuota ? (
// //                                 <Skeleton className="h-2 w-full" />
// //                             ) : (
// //                                 <Progress
// //                                     value={nodeStats.memory}
// //                                     className="h-2"
// //                                 />
// //                             )}
// //                         </div>
// //                         <div>
// //                             <div className="flex justify-between items-center mb-1">
// //                                 <div className="flex items-center">
// //                                     <Server className="h-4 w-4 mr-1 text-gray-500" />
// //                                     <p className="text-sm font-medium">Pods</p>
// //                                 </div>
// //                                 {isLoading || !resourceQuota ? (
// //                                     <Skeleton className="h-4 w-12" />
// //                                 ) : (
// //                                     <p
// //                                         className={`text-sm ${getUsageColorClass(
// //                                             (parseInt(
// //                                                 resourceQuota.usedResources.pods
// //                                             ) /
// //                                                 parseInt(
// //                                                     resourceQuota.hardLimits
// //                                                         .pods
// //                                                 )) *
// //                                                 100
// //                                         )}`}
// //                                     >
// //                                         {resourceQuota.usedResources.pods} /{' '}
// //                                         {resourceQuota.hardLimits.pods} (
// //                                         {(
// //                                             (parseInt(
// //                                                 resourceQuota.usedResources.pods
// //                                             ) /
// //                                                 parseInt(
// //                                                     resourceQuota.hardLimits
// //                                                         .pods
// //                                                 )) *
// //                                             100
// //                                         ).toFixed(2)}
// //                                         %)
// //                                     </p>
// //                                 )}
// //                             </div>
// //                             {isLoading || !resourceQuota ? (
// //                                 <Skeleton className="h-2 w-full" />
// //                             ) : (
// //                                 <Progress
// //                                     value={
// //                                         (parseInt(
// //                                             resourceQuota.usedResources.pods
// //                                         ) /
// //                                             parseInt(
// //                                                 resourceQuota.hardLimits.pods
// //                                             )) *
// //                                         100
// //                                     }
// //                                     className="h-2"
// //                                 />
// //                             )}
// //                         </div>
// //                         <div className="pt-2">
// //                             <p className="text-xs text-gray-500 flex items-center">
// //                                 <Clock className="h-3 w-3 mr-1" />
// //                                 Last Updated:{' '}
// //                                 {new Date().toLocaleTimeString('en-US')}
// //                             </p>
// //                         </div>
// //                     </CardContent>
// //                 </Card>

// //                 {/* Usage Statistics */}
// //                 <Card>
// //                     <CardHeader className="pb-2">
// //                         <CardTitle className="text-lg flex items-center">
// //                             <Activity className="h-5 w-5 mr-2 text-gray-500" />
// //                             Usage Statistics
// //                         </CardTitle>
// //                     </CardHeader>
// //                     <CardContent className="space-y-4">
// //                         <div className="text-center py-4">
// //                             <p className="text-3xl font-bold">
// //                                 {nodeStats.requests.toLocaleString()}
// //                             </p>
// //                             <p className="text-sm text-gray-500">
// //                                 API Requests Today
// //                             </p>
// //                         </div>
// //                         <div className="grid grid-cols-2 gap-4 text-center">
// //                             <div className="bg-gray-50 p-3 rounded-md">
// //                                 <p className="text-lg font-medium">
// //                                     {node.apiConfig?.length || 0}
// //                                 </p>
// //                                 <p className="text-sm text-gray-500">
// //                                     Deployed APIs
// //                                 </p>
// //                             </div>
// //                             <div className="bg-gray-50 p-3 rounded-md">
// //                                 <p className="text-lg font-medium">
// //                                     {getDaysRemaining(node.outdateAt)}
// //                                 </p>
// //                                 <p className="text-sm text-gray-500">
// //                                     Days Remaining
// //                                 </p>
// //                             </div>
// //                         </div>
// //                         <div className="flex justify-center">
// //                             <Button
// //                                 variant="outline"
// //                                 size="sm"
// //                                 className="w-full"
// //                             >
// //                                 <ArrowUpRight className="h-4 w-4 mr-2" />
// //                                 View Detailed Analytics
// //                             </Button>
// //                         </div>
// //                     </CardContent>
// //                 </Card>
// //             </div>
// //         </div>
// //     );
// // }
// 'use client';

// import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
// import { Progress } from '@/components/ui/progress';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import {
//     Server,
//     Cpu,
//     MemoryStickIcon as Memory,
//     Activity,
//     ArrowUpRight,
//     HardDrive,
//     Clock,
//     ExternalLink,
// } from 'lucide-react';
// import { Skeleton } from '../ui/skeleton';
// import type {
//     NodeSchemaType,
//     NodeTierSchemaType,
//     ResourceQuotaSchemaType,
// } from '@/validation/nodetierSchema';
// import type { NodeStats } from '@/types';
// import {
//     cn,
//     formatDate,
//     getDaysRemaining,
//     getNodeStateColor,
//     getUsageColorClass,
// } from '@/lib/utils';

// interface NodeStatisticsProps {
//     node: NodeSchemaType;
//     nodeStats: NodeStats;
//     nodeTier?: NodeTierSchemaType | undefined;
//     resourceQuota?: ResourceQuotaSchemaType | null;
//     timeRange: string;
//     onTimeRangeChange: (range: string) => void;
//     isLoading?: boolean;
// }

// export function NodeStatistics({
//     node,
//     nodeStats,
//     nodeTier,
//     resourceQuota,
//     isLoading = false,
// }: NodeStatisticsProps) {
//     return (
//         <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 {/* Node Information */}
//                 <Card className="h-[400px]">
//                     <CardHeader className="pb-2">
//                         <CardTitle className="text-lg flex items-center">
//                             <Server className="h-5 w-5 mr-2 text-gray-500" />
//                             Node Information
//                         </CardTitle>
//                     </CardHeader>
//                     <CardContent className="space-y-4">
//                         <div className="grid grid-cols-2 gap-2">
//                             <div>
//                                 <p className="text-sm text-gray-500">Tier</p>
//                                 <p className="font-medium">
//                                     {nodeTier?.name || 'Unknown'}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-sm text-gray-500">Status</p>

//                                 <Badge
//                                     className={cn(
//                                         'ml-auto',
//                                         getNodeStateColor(node.state)
//                                     )}
//                                 >
//                                     {node.state}
//                                 </Badge>
//                             </div>
//                             <div>
//                                 <p className="text-sm text-gray-500">
//                                     CPU Limit
//                                 </p>
//                                 <p className="font-medium">
//                                     {resourceQuota?.hardLimits?.[
//                                         'limits.cpu'
//                                     ] ||
//                                         nodeTier?.limitsCpu ||
//                                         'N/A'}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-sm text-gray-500">
//                                     Max Pods
//                                 </p>
//                                 <p className="font-medium">
//                                     {resourceQuota?.hardLimits?.pods ||
//                                         nodeTier?.maxPod ||
//                                         'N/A'}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-sm text-gray-500">
//                                     Memory Limit
//                                 </p>
//                                 <p className="font-medium">
//                                     {resourceQuota?.hardLimits?.[
//                                         'limits.memory'
//                                     ] ||
//                                         nodeTier?.limitsMemory ||
//                                         'N/A'}
//                                 </p>
//                             </div>
//                         </div>
//                         <div>
//                             <p className="text-sm text-gray-500">
//                                 Created Date
//                             </p>
//                             <p className="font-medium">
//                                 {formatDate(node.createdAt)}
//                             </p>
//                         </div>
//                         <div>
//                             <p className="text-sm text-gray-500">
//                                 Expiration Date
//                             </p>
//                             <div className="flex items-center gap-2">
//                                 <p className="font-medium">
//                                     {formatDate(node.outdateAt)}
//                                 </p>
//                                 <Badge
//                                     variant="outline"
//                                     className={
//                                         getDaysRemaining(node.outdateAt) <= 7
//                                             ? 'bg-red-50 text-red-800 border-red-200'
//                                             : 'bg-blue-50 text-blue-800 border-blue-200'
//                                     }
//                                 >
//                                     {getDaysRemaining(node.outdateAt)} days
//                                     remaining
//                                 </Badge>
//                             </div>
//                         </div>
//                         <div>
//                             <p className="text-sm text-gray-500">Node ID</p>
//                             <p className="font-medium truncate" title={node.id}>
//                                 {node.id.substring(0, 8)}...
//                             </p>
//                         </div>

//                         {/* Display API Key if available */}
//                         {node.apiKey && (
//                             <div>
//                                 <p className="text-sm text-gray-500">API Key</p>
//                                 <div className="flex items-center gap-2">
//                                     <p
//                                         className="font-medium truncate text-xs bg-gray-50 p-1 rounded w-full"
//                                         title={node.apiKey}
//                                     >
//                                         {node.apiKey.substring(0, 10)}...
//                                     </p>
//                                     <Button
//                                         variant="ghost"
//                                         size="icon"
//                                         className="h-6 w-6"
//                                         onClick={() => {
//                                             navigator.clipboard.writeText(
//                                                 node.apiKey || ''
//                                             );
//                                             // You could add a toast notification here
//                                         }}
//                                     >
//                                         <svg
//                                             xmlns="http://www.w3.org/2000/svg"
//                                             width="14"
//                                             height="14"
//                                             viewBox="0 0 24 24"
//                                             fill="none"
//                                             stroke="currentColor"
//                                             strokeWidth="2"
//                                             strokeLinecap="round"
//                                             strokeLinejoin="round"
//                                         >
//                                             <rect
//                                                 width="14"
//                                                 height="14"
//                                                 x="8"
//                                                 y="8"
//                                                 rx="2"
//                                                 ry="2"
//                                             />
//                                             <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
//                                         </svg>
//                                     </Button>
//                                 </div>
//                             </div>
//                         )}

//                         {/* Display Subdomain if available */}
//                         {node.subdomains && node.subdomains.length > 0 && (
//                             <div>
//                                 <p className="text-sm text-gray-500">
//                                     Endpoint
//                                 </p>
//                                 <div className="flex items-center gap-2">
//                                     <p
//                                         className="font-medium truncate text-xs bg-gray-50 p-1 rounded w-full"
//                                         title={`https://${node.subdomains[0]}`}
//                                     >
//                                         https://
//                                         {node.subdomains[0].substring(0, 20)}...
//                                     </p>
//                                     <Button
//                                         variant="ghost"
//                                         size="icon"
//                                         className="h-6 w-6"
//                                         onClick={() =>
//                                             window.open(
//                                                 `https://${node.subdomains[0]}`,
//                                                 '_blank'
//                                             )
//                                         }
//                                     >
//                                         <ExternalLink className="h-3 w-3" />
//                                     </Button>
//                                 </div>
//                             </div>
//                         )}
//                     </CardContent>
//                 </Card>

//                 {/* Resource Usage */}
//                 <Card>
//                     <CardHeader className="pb-2">
//                         <CardTitle className="text-lg flex items-center">
//                             <HardDrive className="h-5 w-5 mr-2 text-gray-500" />
//                             Resource Usage
//                             {isLoading && (
//                                 <Skeleton className="h-4 w-4 rounded-full ml-2 animate-pulse" />
//                             )}
//                         </CardTitle>
//                     </CardHeader>
//                     <CardContent className="space-y-4">
//                         {/* CPU Progress Bar */}
//                         <div>
//                             <div className="flex justify-between items-center mb-1">
//                                 <div className="flex items-center">
//                                     <Cpu className="h-4 w-4 mr-1 text-gray-500" />
//                                     <p className="text-sm font-medium">CPU</p>
//                                 </div>
//                                 {isLoading ? (
//                                     <Skeleton className="h-4 w-12" />
//                                 ) : (
//                                     <p
//                                         className={`text-sm ${getUsageColorClass(
//                                             nodeStats.cpu
//                                         )}`}
//                                     >
//                                         {resourceQuota?.usedResources?.[
//                                             'limits.cpu'
//                                         ] || '0m'}{' '}
//                                         /{' '}
//                                         {resourceQuota?.hardLimits?.[
//                                             'limits.cpu'
//                                         ] ||
//                                             nodeTier?.limitsCpu ||
//                                             '1000m'}{' '}
//                                         ({nodeStats.cpu.toFixed(2)}%)
//                                     </p>
//                                 )}
//                             </div>
//                             {isLoading ? (
//                                 <Skeleton className="h-2 w-full" />
//                             ) : (
//                                 <Progress
//                                     value={nodeStats.cpu}
//                                     className="h-2"
//                                 />
//                             )}
//                         </div>

//                         {/* Memory Progress Bar */}
//                         <div>
//                             <div className="flex justify-between items-center mb-1">
//                                 <div className="flex items-center">
//                                     <Memory className="h-4 w-4 mr-1 text-gray-500" />
//                                     <p className="text-sm font-medium">
//                                         Memory
//                                     </p>
//                                 </div>
//                                 {isLoading ? (
//                                     <Skeleton className="h-4 w-12" />
//                                 ) : (
//                                     <p
//                                         className={`text-sm ${getUsageColorClass(
//                                             nodeStats.memory
//                                         )}`}
//                                     >
//                                         {resourceQuota?.usedResources?.[
//                                             'limits.memory'
//                                         ] || '0Mi'}{' '}
//                                         /{' '}
//                                         {resourceQuota?.hardLimits?.[
//                                             'limits.memory'
//                                         ] ||
//                                             nodeTier?.limitsMemory ||
//                                             '2048Mi'}{' '}
//                                         ({nodeStats.memory.toFixed(2)}%)
//                                     </p>
//                                 )}
//                             </div>
//                             {isLoading ? (
//                                 <Skeleton className="h-2 w-full" />
//                             ) : (
//                                 <Progress
//                                     value={nodeStats.memory}
//                                     className="h-2"
//                                 />
//                             )}
//                         </div>

//                         {/* Pods Progress Bar */}
//                         <div>
//                             <div className="flex justify-between items-center mb-1">
//                                 <div className="flex items-center">
//                                     <Server className="h-4 w-4 mr-1 text-gray-500" />
//                                     <p className="text-sm font-medium">Pods</p>
//                                 </div>
//                                 {isLoading ? (
//                                     <Skeleton className="h-4 w-12" />
//                                 ) : resourceQuota?.usedResources?.pods &&
//                                   resourceQuota?.hardLimits?.pods ? (
//                                     <p
//                                         className={`text-sm ${getUsageColorClass(
//                                             (Number.parseInt(
//                                                 resourceQuota.usedResources.pods
//                                             ) /
//                                                 Number.parseInt(
//                                                     resourceQuota.hardLimits
//                                                         .pods
//                                                 )) *
//                                                 100
//                                         )}`}
//                                     >
//                                         {resourceQuota.usedResources.pods} /{' '}
//                                         {resourceQuota.hardLimits.pods} (
//                                         {(
//                                             (Number.parseInt(
//                                                 resourceQuota.usedResources.pods
//                                             ) /
//                                                 Number.parseInt(
//                                                     resourceQuota.hardLimits
//                                                         .pods
//                                                 )) *
//                                             100
//                                         ).toFixed(2)}
//                                         %)
//                                     </p>
//                                 ) : (
//                                     <p className="text-sm">
//                                         0 / {nodeTier?.maxPod || '1'} (0.00%)
//                                     </p>
//                                 )}
//                             </div>
//                             {isLoading ? (
//                                 <Skeleton className="h-2 w-full" />
//                             ) : resourceQuota?.usedResources?.pods &&
//                               resourceQuota?.hardLimits?.pods ? (
//                                 <Progress
//                                     value={
//                                         (Number.parseInt(
//                                             resourceQuota.usedResources.pods
//                                         ) /
//                                             Number.parseInt(
//                                                 resourceQuota.hardLimits.pods
//                                             )) *
//                                         100
//                                     }
//                                     className="h-2"
//                                 />
//                             ) : (
//                                 <Progress value={0} className="h-2" />
//                             )}
//                         </div>
//                         <div className="pt-2">
//                             <p className="text-xs text-gray-500 flex items-center">
//                                 <Clock className="h-3 w-3 mr-1" />
//                                 Last Updated:{' '}
//                                 {new Date().toLocaleTimeString('en-US')}
//                             </p>
//                         </div>
//                     </CardContent>
//                 </Card>

//                 {/* Usage Statistics */}
//                 <Card>
//                     <CardHeader className="pb-2">
//                         <CardTitle className="text-lg flex items-center">
//                             <Activity className="h-5 w-5 mr-2 text-gray-500" />
//                             Usage Statistics
//                         </CardTitle>
//                     </CardHeader>
//                     <CardContent className="space-y-4">
//                         <div className="text-center py-4">
//                             <p className="text-3xl font-bold">
//                                 {nodeStats.requests?.toLocaleString() || '0'}
//                             </p>
//                             <p className="text-sm text-gray-500">
//                                 API Requests Today
//                             </p>
//                         </div>
//                         <div className="grid grid-cols-2 gap-4 text-center">
//                             <div className="bg-gray-50 p-3 rounded-md">
//                                 <p className="text-lg font-medium">
//                                     {node.apiId ? 1 : 0}
//                                 </p>
//                                 <p className="text-sm text-gray-500">
//                                     Deployed APIs
//                                 </p>
//                             </div>
//                             <div className="bg-gray-50 p-3 rounded-md">
//                                 <p className="text-lg font-medium">
//                                     {getDaysRemaining(node.outdateAt)}
//                                 </p>
//                                 <p className="text-sm text-gray-500">
//                                     Days Remaining
//                                 </p>
//                             </div>
//                         </div>
//                         <div className="flex justify-center">
//                             <Button
//                                 variant="outline"
//                                 size="sm"
//                                 className="w-full"
//                             >
//                                 <ArrowUpRight className="h-4 w-4 mr-2" />
//                                 View Detailed Analytics
//                             </Button>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </div>
//     );
// }

// import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
// import { Progress } from '@/components/ui/progress';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import {
//     Server,
//     Cpu,
//     MemoryStickIcon as Memory,
//     Activity,
//     ArrowUpRight,
//     HardDrive,
//     Clock,
// } from 'lucide-react';
// import { Skeleton } from '../ui/skeleton';
// import type {
//     NodeSchemaType,
//     NodeTierSchemaType,
//     ResourceQuotaSchemaType,
// } from '@/validation/nodetierSchema';
// import type { NodeStats } from '@/types';
// import {
//     cn,
//     formatDate,
//     getDaysRemaining,
//     getNodeStateColor,
//     getUsageColorClass,
// } from '@/lib/utils';

// interface NodeStatisticsProps {
//     node: NodeSchemaType;
//     nodeStats: NodeStats;
//     nodeTier?: NodeTierSchemaType | undefined;
//     resourceQuota?: ResourceQuotaSchemaType | null;
//     timeRange: string;
//     onTimeRangeChange: (range: string) => void;
//     isLoading?: boolean;
// }

// export function NodeStatistics({
//     node,
//     nodeStats,
//     nodeTier,
//     resourceQuota,
//     isLoading = false,
// }: NodeStatisticsProps) {
//     return (
//         <div className="space-y-6">
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 {/* Node Information */}
//                 <Card className="h-[400px]">
//                     <CardHeader className="pb-2">
//                         <CardTitle className="text-lg flex items-center">
//                             <Server className="h-5 w-5 mr-2 text-gray-500" />
//                             Node Information
//                         </CardTitle>
//                     </CardHeader>
//                     <CardContent className="space-y-4">
//                         <div className="grid grid-cols-2 gap-2">
//                             <div>
//                                 <p className="text-sm text-gray-500">Tier</p>
//                                 <p className="font-medium">
//                                     {nodeTier?.name || 'Unknown'}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-sm text-gray-500">Status</p>

//                                 <Badge
//                                     className={cn(
//                                         'ml-auto',
//                                         getNodeStateColor(node.state)
//                                     )}
//                                 >
//                                     {node.state}
//                                 </Badge>
//                             </div>
//                             <div>
//                                 <p className="text-sm text-gray-500">
//                                     CPU Limit
//                                 </p>
//                                 <p className="font-medium">
//                                     {resourceQuota?.hardLimits?.[
//                                         'limits.cpu'
//                                     ] ||
//                                         nodeTier?.limitsCpu ||
//                                         'N/A'}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-sm text-gray-500">
//                                     Max Pods
//                                 </p>
//                                 <p className="font-medium">
//                                     {resourceQuota?.hardLimits?.pods ||
//                                         nodeTier?.maxPod ||
//                                         'N/A'}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-sm text-gray-500">
//                                     Memory Limit
//                                 </p>
//                                 <p className="font-medium">
//                                     {resourceQuota?.hardLimits?.[
//                                         'limits.memory'
//                                     ] ||
//                                         nodeTier?.limitsMemory ||
//                                         'N/A'}
//                                 </p>
//                             </div>
//                         </div>
//                         <div>
//                             <p className="text-sm text-gray-500">
//                                 Created Date
//                             </p>
//                             <p className="font-medium">
//                                 {formatDate(node.createdAt)}
//                             </p>
//                         </div>
//                         <div>
//                             <p className="text-sm text-gray-500">
//                                 Expiration Date
//                             </p>
//                             <div className="flex items-center gap-2">
//                                 <p className="font-medium">
//                                     {formatDate(node.outdateAt)}
//                                 </p>
//                                 <Badge
//                                     variant="outline"
//                                     className={
//                                         getDaysRemaining(node.outdateAt) <= 7
//                                             ? 'bg-red-50 text-red-800 border-red-200'
//                                             : 'bg-blue-50 text-blue-800 border-blue-200'
//                                     }
//                                 >
//                                     {getDaysRemaining(node.outdateAt)} days
//                                     remaining
//                                 </Badge>
//                             </div>
//                         </div>
//                     </CardContent>
//                 </Card>

//                 {/* Resource Usage */}
//                 <Card>
//                     <CardHeader className="pb-2">
//                         <CardTitle className="text-lg flex items-center">
//                             <HardDrive className="h-5 w-5 mr-2 text-gray-500" />
//                             Resource Usage
//                             {isLoading && (
//                                 <Skeleton className="h-4 w-4 rounded-full ml-2 animate-pulse" />
//                             )}
//                         </CardTitle>
//                     </CardHeader>
//                     <CardContent className="space-y-4">
//                         {/* CPU Progress Bar */}
//                         <div>
//                             <div className="flex justify-between items-center mb-1">
//                                 <div className="flex items-center">
//                                     <Cpu className="h-4 w-4 mr-1 text-gray-500" />
//                                     <p className="text-sm font-medium">CPU</p>
//                                 </div>
//                                 {isLoading ? (
//                                     <Skeleton className="h-4 w-12" />
//                                 ) : (
//                                     <p
//                                         className={`text-sm ${getUsageColorClass(
//                                             nodeStats.cpu
//                                         )}`}
//                                     >
//                                         {nodeStats.actualCpuMillicores
//                                             ? `${nodeStats.actualCpuMillicores}m`
//                                             : '0m'}{' '}
//                                         /{' '}
//                                         {resourceQuota?.hardLimits?.[
//                                             'limits.cpu'
//                                         ] ||
//                                             nodeTier?.limitsCpu ||
//                                             '1000m'}{' '}
//                                         ({nodeStats.cpu.toFixed(2)}%)
//                                     </p>
//                                 )}
//                             </div>
//                             {isLoading ? (
//                                 <Skeleton className="h-2 w-full" />
//                             ) : (
//                                 <Progress
//                                     value={nodeStats.cpu}
//                                     className="h-2"
//                                 />
//                             )}
//                         </div>

//                         {/* Memory Progress Bar */}
//                         <div>
//                             <div className="flex justify-between items-center mb-1">
//                                 <div className="flex items-center">
//                                     <Memory className="h-4 w-4 mr-1 text-gray-500" />
//                                     <p className="text-sm font-medium">
//                                         Memory
//                                     </p>
//                                 </div>
//                                 {isLoading ? (
//                                     <Skeleton className="h-4 w-12" />
//                                 ) : (
//                                     <p
//                                         className={`text-sm ${getUsageColorClass(
//                                             nodeStats.memory
//                                         )}`}
//                                     >
//                                         {nodeStats.actualMemoryMiB
//                                             ? `${nodeStats.actualMemoryMiB.toFixed(
//                                                   2
//                                               )}Mi`
//                                             : '0Mi'}{' '}
//                                         /{' '}
//                                         {resourceQuota?.hardLimits?.[
//                                             'limits.memory'
//                                         ] ||
//                                             nodeTier?.limitsMemory ||
//                                             '2048Mi'}{' '}
//                                         ({nodeStats.memory.toFixed(2)}%)
//                                     </p>
//                                 )}
//                             </div>
//                             {isLoading ? (
//                                 <Skeleton className="h-2 w-full" />
//                             ) : (
//                                 <Progress
//                                     value={nodeStats.memory}
//                                     className="h-2"
//                                 />
//                             )}
//                         </div>

//                         {/* Pods Progress Bar */}
//                         <div>
//                             <div className="flex justify-between items-center mb-1">
//                                 <div className="flex items-center">
//                                     <Server className="h-4 w-4 mr-1 text-gray-500" />
//                                     <p className="text-sm font-medium">Pods</p>
//                                 </div>
//                                 {isLoading ? (
//                                     <Skeleton className="h-4 w-12" />
//                                 ) : resourceQuota?.usedResources?.pods &&
//                                   resourceQuota?.hardLimits?.pods ? (
//                                     <p
//                                         className={`text-sm ${getUsageColorClass(
//                                             (Number.parseInt(
//                                                 resourceQuota.usedResources.pods
//                                             ) /
//                                                 Number.parseInt(
//                                                     resourceQuota.hardLimits
//                                                         .pods
//                                                 )) *
//                                                 100
//                                         )}`}
//                                     >
//                                         {resourceQuota.usedResources.pods} /{' '}
//                                         {resourceQuota.hardLimits.pods} (
//                                         {(
//                                             (Number.parseInt(
//                                                 resourceQuota.usedResources.pods
//                                             ) /
//                                                 Number.parseInt(
//                                                     resourceQuota.hardLimits
//                                                         .pods
//                                                 )) *
//                                             100
//                                         ).toFixed(2)}
//                                         %)
//                                     </p>
//                                 ) : (
//                                     <p className="text-sm">
//                                         0 / {nodeTier?.maxPod || '1'} (0.00%)
//                                     </p>
//                                 )}
//                             </div>
//                             {isLoading ? (
//                                 <Skeleton className="h-2 w-full" />
//                             ) : resourceQuota?.usedResources?.pods &&
//                               resourceQuota?.hardLimits?.pods ? (
//                                 <Progress
//                                     value={
//                                         (Number.parseInt(
//                                             resourceQuota.usedResources.pods
//                                         ) /
//                                             Number.parseInt(
//                                                 resourceQuota.hardLimits.pods
//                                             )) *
//                                         100
//                                     }
//                                     className="h-2"
//                                 />
//                             ) : (
//                                 <Progress value={0} className="h-2" />
//                             )}
//                         </div>
//                         <div className="pt-2">
//                             <p className="text-xs text-gray-500 flex items-center">
//                                 <Clock className="h-3 w-3 mr-1" />
//                                 Last Updated:{' '}
//                                 {new Date().toLocaleTimeString('en-US')}
//                             </p>
//                         </div>
//                     </CardContent>
//                 </Card>

//                 {/* Usage Statistics */}
//                 <Card>
//                     <CardHeader className="pb-2">
//                         <CardTitle className="text-lg flex items-center">
//                             <Activity className="h-5 w-5 mr-2 text-gray-500" />
//                             Usage Statistics
//                         </CardTitle>
//                     </CardHeader>
//                     <CardContent className="space-y-4">
//                         <div className="text-center py-4">
//                             <p className="text-3xl font-bold">
//                                 {nodeStats.requests?.toLocaleString() || '0'}
//                             </p>
//                             <p className="text-sm text-gray-500">
//                                 API Requests Today
//                             </p>
//                         </div>
//                         <div className="grid grid-cols-2 gap-4 text-center">
//                             <div className="bg-gray-50 p-3 rounded-md">
//                                 <p className="text-lg font-medium">
//                                     {node.apiId ? 1 : 0}
//                                 </p>
//                                 <p className="text-sm text-gray-500">
//                                     Deployed APIs
//                                 </p>
//                             </div>
//                             <div className="bg-gray-50 p-3 rounded-md">
//                                 <p className="text-lg font-medium">
//                                     {getDaysRemaining(node.outdateAt)}
//                                 </p>
//                                 <p className="text-sm text-gray-500">
//                                     Days Remaining
//                                 </p>
//                             </div>
//                         </div>
//                         <div className="flex justify-center">
//                             <Button
//                                 variant="outline"
//                                 size="sm"
//                                 className="w-full"
//                             >
//                                 <ArrowUpRight className="h-4 w-4 mr-2" />
//                                 View Detailed Analytics
//                             </Button>
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         </div>
//     );
// }
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Server,
    Cpu,
    MemoryStickIcon as Memory,
    Activity,
    ArrowUpRight,
    HardDrive,
    Clock,
} from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import type {
    NodeSchemaType,
    NodeTierSchemaType,
    ResourceQuotaSchemaType,
} from '@/validation/nodetierSchema';
import type { NodeStats } from '@/types';
import {
    cn,
    formatDate,
    getDaysRemaining,
    getNodeStateColor,
    getUsageColorClass,
} from '@/lib/utils';

interface NodeStatisticsProps {
    node: NodeSchemaType;
    nodeStats: NodeStats;
    nodeTier?: NodeTierSchemaType | undefined;
    resourceQuota?: ResourceQuotaSchemaType | null;
    isLoading?: boolean;
    timeRange: string;
    onTimeRangeChange: (timeRange: string) => void;
}

export function NodeStatistics({
    node,
    nodeStats,
    nodeTier,
    resourceQuota,
    isLoading = false,
    timeRange,
    onTimeRangeChange,
}: NodeStatisticsProps) {
    const [lastUpdated, setLastUpdated] = useState(new Date());

    // Danh sách tùy chọn timeRange với nhãn thân thiện
    const timeRangeOptions = [
        { value: '15d', label: 'Last 15 Days' },
        { value: '30d', label: 'Last 30 Days' },
        { value: '360h', label: 'Last 360 Hours' },
        { value: '7d', label: 'Last 7 Days' },
        { value: '24h', label: 'Last 24 Hours' },
    ];

    // Lấy nhãn cho timeRange hiện tại
    const getTimeRangeLabel = () => {
        const option = timeRangeOptions.find((opt) => opt.value === timeRange);
        return option ? option.label : 'Last 15 Days';
    };

    // Cập nhật thời gian khi dữ liệu thay đổi
    useEffect(() => {
        if (!isLoading) {
            setLastUpdated(new Date());
        }
    }, [isLoading, nodeStats]);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Node Information */}
                <Card className="h-[400px]">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center">
                            <Server className="h-5 w-5 mr-2 text-gray-500" />
                            Node Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <p className="text-sm text-gray-500">Tier</p>
                                <p className="font-medium">
                                    {nodeTier?.name || 'Data unavailable'}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Status</p>
                                <Badge
                                    className={cn(
                                        'ml-auto',
                                        getNodeStateColor(node.state)
                                    )}
                                >
                                    {node.state}
                                </Badge>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">
                                    CPU Limit
                                </p>
                                <p className="font-medium">
                                    {resourceQuota?.hardLimits?.[
                                        'limits.cpu'
                                    ] ||
                                        nodeTier?.limitsCpu ||
                                        'Data unavailable'}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">
                                    Max Pods
                                </p>
                                <p className="font-medium">
                                    {resourceQuota?.hardLimits?.pods ||
                                        nodeTier?.maxPod ||
                                        'Data unavailable'}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">
                                    Memory Limit
                                </p>
                                <p className="font-medium">
                                    {resourceQuota?.hardLimits?.[
                                        'limits.memory'
                                    ] ||
                                        nodeTier?.limitsMemory ||
                                        'Data unavailable'}
                                </p>
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">
                                Created Date
                            </p>
                            <p className="font-medium">
                                {formatDate(node.createdAt) ||
                                    'Data unavailable'}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">
                                Expiration Date
                            </p>
                            <div className="flex items-center gap-2">
                                <p className="font-medium">
                                    {formatDate(node.outdateAt) ||
                                        'Data unavailable'}
                                </p>
                                {node.outdateAt && (
                                    <Badge
                                        variant="outline"
                                        className={
                                            getDaysRemaining(node.outdateAt) <=
                                            7
                                                ? 'bg-red-50 text-red-800 border-red-200'
                                                : 'bg-blue-50 text-blue-800 border-blue-200'
                                        }
                                    >
                                        {getDaysRemaining(node.outdateAt)} days
                                        remaining
                                    </Badge>
                                )}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Resource Usage */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center">
                            <HardDrive className="h-5 w-5 mr-2 text-gray-500" />
                            Resource Usage
                            {isLoading && (
                                <Skeleton className="h-4 w-4 rounded-full ml-2 animate-pulse" />
                            )}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* CPU Progress Bar */}
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <div className="flex items-center">
                                    <Cpu className="h-4 w-4 mr-1 text-gray-500" />
                                    <p className="text-sm font-medium">CPU</p>
                                </div>
                                {isLoading ? (
                                    <Skeleton className="h-4 w-12" />
                                ) : (
                                    <p
                                        className={`text-sm ${getUsageColorClass(
                                            nodeStats.cpu || 0
                                        )}`}
                                    >
                                        {(
                                            nodeStats.actualCpuMillicores || 0
                                        ).toFixed(2)}
                                        m /{' '}
                                        {resourceQuota?.hardLimits?.[
                                            'limits.cpu'
                                        ] ||
                                            nodeTier?.limitsCpu ||
                                            '1000m'}{' '}
                                        ({(nodeStats.cpu || 0).toFixed(2)}%)
                                    </p>
                                )}
                            </div>
                            {isLoading ? (
                                <Skeleton className="h-2 w-full" />
                            ) : (
                                <Progress
                                    value={nodeStats.cpu || 0}
                                    className="h-2"
                                />
                            )}
                        </div>

                        {/* Memory Progress Bar */}
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <div className="flex items-center">
                                    <Memory className="h-4 w-4 mr-1 text-gray-500" />
                                    <p className="text-sm font-medium">
                                        Memory
                                    </p>
                                </div>
                                {isLoading ? (
                                    <Skeleton className="h-4 w-12" />
                                ) : (
                                    <p
                                        className={`text-sm ${getUsageColorClass(
                                            nodeStats.memory || 0
                                        )}`}
                                    >
                                        {(
                                            nodeStats.actualMemoryMiB || 0
                                        ).toFixed(2)}
                                        Mi /{' '}
                                        {resourceQuota?.hardLimits?.[
                                            'limits.memory'
                                        ] ||
                                            nodeTier?.limitsMemory ||
                                            '2048Mi'}{' '}
                                        ({(nodeStats.memory || 0).toFixed(2)}%)
                                    </p>
                                )}
                            </div>
                            {isLoading ? (
                                <Skeleton className="h-2 w-full" />
                            ) : (
                                <Progress
                                    value={nodeStats.memory || 0}
                                    className="h-2"
                                />
                            )}
                        </div>

                        {/* Pods Progress Bar */}
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <div className="flex items-center">
                                    <Server className="h-4 w-4 mr-1 text-gray-500" />
                                    <p className="text-sm font-medium">Pods</p>
                                </div>
                                {isLoading ? (
                                    <Skeleton className="h-4 w-12" />
                                ) : resourceQuota?.usedResources?.pods &&
                                  resourceQuota?.hardLimits?.pods ? (
                                    <p
                                        className={`text-sm ${getUsageColorClass(
                                            (Number.parseInt(
                                                resourceQuota.usedResources.pods
                                            ) /
                                                Number.parseInt(
                                                    resourceQuota.hardLimits
                                                        .pods
                                                )) *
                                                100
                                        )}`}
                                    >
                                        {resourceQuota.usedResources.pods} /{' '}
                                        {resourceQuota.hardLimits.pods} (
                                        {(
                                            (Number.parseInt(
                                                resourceQuota.usedResources.pods
                                            ) /
                                                Number.parseInt(
                                                    resourceQuota.hardLimits
                                                        .pods
                                                )) *
                                            100
                                        ).toFixed(2)}
                                        %)
                                    </p>
                                ) : (
                                    <p className="text-sm text-gray-500">
                                        Pod data unavailable
                                    </p>
                                )}
                            </div>
                            {isLoading ? (
                                <Skeleton className="h-2 w-full" />
                            ) : resourceQuota?.usedResources?.pods &&
                              resourceQuota?.hardLimits?.pods ? (
                                <Progress
                                    value={
                                        (Number.parseInt(
                                            resourceQuota.usedResources.pods
                                        ) /
                                            Number.parseInt(
                                                resourceQuota.hardLimits.pods
                                            )) *
                                        100
                                    }
                                    className="h-2"
                                />
                            ) : (
                                <Progress value={0} className="h-2" />
                            )}
                        </div>
                        <div className="pt-2">
                            <p className="text-xs text-gray-500 flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                Last Updated:{' '}
                                {lastUpdated.toLocaleTimeString('en-US')}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Usage Statistics */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg flex items-center">
                            <Activity className="h-5 w-5 mr-2 text-gray-500" />
                            Usage Statistics
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-center mb-4">
                            <Select
                                value={timeRange}
                                onValueChange={onTimeRangeChange}
                                disabled={isLoading}
                            >
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Select time range" />
                                </SelectTrigger>
                                <SelectContent>
                                    {timeRangeOptions.map((option) => (
                                        <SelectItem
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        {nodeStats.requests > 0 && (
                            <div className="text-center py-4">
                                <p className="text-3xl font-bold">
                                    {nodeStats.requests.toLocaleString()}
                                </p>
                                <p className="text-sm text-gray-500">
                                    API Requests ({getTimeRangeLabel()})
                                </p>
                            </div>
                        )}
                        <div className="grid grid-cols-2 gap-4 text-center">
                            <div className="bg-gray-50 p-3 rounded-md">
                                <p className="text-lg font-medium">
                                    {node.apiId ? 1 : 0}
                                </p>
                                <p className="text-sm text-gray-500">
                                    Deployed APIs
                                </p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-md">
                                <p className="text-lg font-medium">
                                    {getDaysRemaining(node.outdateAt)}
                                </p>
                                <p className="text-sm text-gray-500">
                                    Days Remaining
                                </p>
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <Button
                                variant="outline"
                                size="sm"
                                className="w-full"
                                disabled
                                title="Detailed analytics coming soon"
                            >
                                <ArrowUpRight className="h-4 w-4 mr-2" />
                                View Detailed Analytics
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
