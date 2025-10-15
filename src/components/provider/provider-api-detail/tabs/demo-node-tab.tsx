// import type React from 'react';

// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
// import { Badge } from '@/components/ui/badge';
// import { Skeleton } from '@/components/ui/skeleton';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Progress } from '@/components/ui/progress';
// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue,
// } from '@/components/ui/select';
// import {
//     ExternalLink,
//     Server,
//     Terminal,
//     RefreshCw,
//     AlertCircle,
//     Globe,
//     Activity,
//     Cpu,
//     Copy,
//     FileText,
//     Database,
//     Code,
//     CheckCircle,
//     Scale,
//     Clock,
//     XCircle,
//     Info,
// } from 'lucide-react';
// import type { ApiSchemaType } from '@/validation/apiSchema';
// import { useState, useEffect, useMemo } from 'react';
// import { toast } from '@/hooks/use-toast';

// import { NodeSchemaType } from '@/validation/nodetierSchema';
// import {
//     useMyNodes,
//     useResourceQuota,
//     useResourceUsage,
//     usePods,
//     usePodLogs,
// } from '@/hooks/use-node';
// import { parseResourceValue } from '@/lib/utils';

// // Loading indicator component
// const LoadingIndicator = ({ message = 'Loading...' }: { message?: string }) => (
//     <div className="flex items-center justify-center py-8">
//         <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
//         <span className="ml-2 text-muted-foreground">{message}</span>
//     </div>
// );

// // Error display component
// const ErrorDisplay = ({
//     error,
//     onRetry,
//     title = 'Error',
//     showRetry = true,
// }: {
//     error: Error | unknown;
//     onRetry?: () => void;
//     title?: string;
//     showRetry?: boolean;
// }) => (
//     <Alert variant="destructive" className="my-4">
//         <div className="flex items-start">
//             <XCircle className="h-5 w-5 mt-0.5" />
//             <div className="ml-2">
//                 <AlertTitle>{title}</AlertTitle>
//                 <AlertDescription className="mt-1">
//                     {error instanceof Error
//                         ? error.message
//                         : 'An unexpected error occurred'}
//                     {showRetry && onRetry && (
//                         <Button
//                             variant="outline"
//                             size="sm"
//                             onClick={onRetry}
//                             className="mt-2"
//                         >
//                             <RefreshCw className="h-3.5 w-3.5 mr-1" />
//                             Try Again
//                         </Button>
//                     )}
//                 </AlertDescription>
//             </div>
//         </div>
//     </Alert>
// );

// // No data display component
// const NoDataDisplay = ({
//     message,
//     icon = <Info className="h-5 w-5" />,
// }: {
//     message: string;
//     icon?: React.ReactNode;
// }) => (
//     <div className="flex flex-col items-center justify-center py-8 text-center">
//         <div className="bg-muted rounded-full p-3 mb-3">{icon}</div>
//         <p className="text-muted-foreground">{message}</p>
//     </div>
// );

// interface DemoNodeTabProps {
//     data: ApiSchemaType;
// }

// export const DemoNodeTab = ({ data }: DemoNodeTabProps) => {
//     const [selectedPod, setSelectedPod] = useState<string>('');
//     const [activeTab, setActiveTab] = useState<string>('overview');
//     const [isRefreshingOverview, setIsRefreshingOverview] = useState(false);
//     const [isRefreshingResources, setIsRefreshingResources] = useState(false);
//     const [isRefreshingPods, setIsRefreshingPods] = useState(false);
//     const [isRefreshingLogs, setIsRefreshingLogs] = useState(false);

//     const {
//         data: nodesData,
//         isLoading: isLoadingNodes,
//         refetch: refetchNodes,
//         isFetching: isNodesRefetching,
//         isError: isNodesError,
//         error: nodesError,
//     } = useMyNodes();
//     const nodeMap = useMemo(() => {
//         const map = new Map<string, NodeSchemaType>();
//         if (nodesData) {
//             nodesData.forEach((node) => {
//                 if (node.id) {
//                     map.set(node.id, node);
//                 }
//             });
//         }
//         return map;
//     }, [nodesData]);

//     const selectedNode = data.demoNodeId ? nodeMap.get(data.demoNodeId) : null;

//     const {
//         data: resourceUsage,
//         isLoading: isLoadingResourceUsage,
//         refetch: refetchResourceUsage,
//         isError: isResourceUsageError,
//         error: resourceUsageError,
//         isFetching: isResourceUsageRefetching,
//     } = useResourceUsage(selectedNode?.id);

//     const {
//         data: resourceQuota,
//         isLoading: isLoadingResourceQuota,
//         refetch: refetchResourceQuota,
//         isError: isResourceQuotaError,
//         error: resourceQuotaError,
//         isFetching: isResourceQuotaRefetching,
//     } = useResourceQuota(selectedNode?.id);

//     const {
//         data: pods,
//         isLoading: isLoadingPods,
//         refetch: refetchPods,
//         isError: isPodsError,
//         error: podsError,
//         isFetching: isPodsRefetching,
//     } = usePods(selectedNode?.id, data.id);

//     const selectedPodName = selectedPod ? selectedPod.split(' - ')[0] : '';

//     const {
//         data: podLogs,
//         isLoading: isLoadingPodLogs,
//         refetch: refetchPodLogs,
//         isError: isPodLogsError,
//         error: podLogsError,
//         isFetching: isPodLogsRefetching,
//     } = usePodLogs(selectedNode?.id, selectedPodName);

//     useEffect(() => {
//         if (pods && pods.length > 0 && !selectedPod) {
//             setSelectedPod(`${pods[0].name} - ${pods[0].status}`);
//         }
//     }, [pods, selectedPod]);

//     const refreshAllData = () => {
//         toast({
//             title: 'Refreshing data',
//             description: 'Fetching the latest node information...',
//         });

//         setIsRefreshingOverview(true);
//         setIsRefreshingResources(true);
//         setIsRefreshingPods(true);
//         setIsRefreshingLogs(true);

//         refetchNodes().then(() => setIsRefreshingOverview(false));

//         if (selectedNode?.id) {
//             refetchResourceUsage().then(() => setIsRefreshingResources(false));
//             refetchResourceQuota().then(() => setIsRefreshingResources(false));
//             refetchPods().then(() => setIsRefreshingPods(false));

//             if (selectedPodName) {
//                 refetchPodLogs().then(() => setIsRefreshingLogs(false));
//             } else {
//                 setIsRefreshingLogs(false);
//             }
//         } else {
//             setIsRefreshingResources(false);
//             setIsRefreshingPods(false);
//             setIsRefreshingLogs(false);
//         }
//     };

//     const refreshOverviewTab = () => {
//         if (isNodesRefetching) return;

//         setIsRefreshingOverview(true);
//         refetchNodes().then(() => {
//             setIsRefreshingOverview(false);
//             toast({
//                 title: 'Overview refreshed',
//                 description: 'Node information has been updated',
//             });
//         });
//     };

//     const refreshResourcesTab = () => {
//         setIsRefreshingResources(true);
//         Promise.all([refetchResourceUsage(), refetchResourceQuota()]).then(
//             () => {
//                 setIsRefreshingResources(false);
//                 toast({
//                     title: 'Resources refreshed',
//                     description: 'Resource usage information has been updated',
//                 });
//             }
//         );
//     };

//     const refreshPodsTab = () => {
//         setIsRefreshingPods(true);
//         refetchPods().then(() => {
//             setIsRefreshingPods(false);
//             toast({
//                 title: 'Pods refreshed',
//                 description: 'Pod information has been updated',
//             });
//         });
//     };

//     const refreshLogsTab = () => {
//         setIsRefreshingLogs(true);
//         refetchPodLogs().then(() => {
//             setIsRefreshingLogs(false);
//             toast({
//                 title: 'Logs refreshed',
//                 description: 'Pod logs have been updated',
//             });
//         });
//     };

//     const copyApiKey = () => {
//         if (selectedNode?.apiKey) {
//             navigator.clipboard.writeText(selectedNode.apiKey);
//             toast({
//                 title: 'Copied to clipboard',
//                 description: 'API key has been copied to clipboard',
//             });
//         }
//     };

//     const handlePodChange = (podName: string) => {
//         setSelectedPod(podName);
//         setIsRefreshingLogs(true);
//         refetchPodLogs().then(() => setIsRefreshingLogs(false));
//     };

//     const formatCpuUsage = (milliCores: number) => {
//         return `${milliCores.toFixed(2)} millicores`;
//     };

//     const formatMemoryUsage = (memoryMiB: number) => {
//         if (memoryMiB < 1024) {
//             return `${memoryMiB.toFixed(2)} MiB`;
//         } else {
//             return `${(memoryMiB / 1024).toFixed(2)} GiB`;
//         }
//     };

//     // Updated calculatePercentage function to handle errors
//     const calculatePercentage = (used: string, limit: string): number => {
//         const usedValue = parseResourceValue(used);
//         const limitValue = parseResourceValue(limit);
//         if (limitValue === 0) return 0; // Avoid division by zero
//         return Math.min((usedValue / limitValue) * 100, 100); // Limit to max 100%
//     };

//     if (!data.demoNodeId) {
//         return (
//             <Alert>
//                 <AlertCircle className="h-4 w-4" />
//                 <AlertTitle>No Demo Node Available</AlertTitle>
//                 <AlertDescription>
//                     This API does not have a demo node configured. Demo nodes
//                     allow you to test the API in a sandbox environment.
//                 </AlertDescription>
//             </Alert>
//         );
//     }

//     if (isNodesError) {
//         return (
//             <ErrorDisplay
//                 error={nodesError}
//                 onRetry={refetchNodes}
//                 title="Error Loading Node Data"
//             />
//         );
//     }

//     const isCurrentTabRefreshing = () => {
//         switch (activeTab) {
//             case 'overview':
//                 return isRefreshingOverview || isNodesRefetching;
//             case 'resources':
//                 return (
//                     isRefreshingResources ||
//                     isResourceUsageRefetching ||
//                     isResourceQuotaRefetching
//                 );
//             case 'pods':
//                 return isRefreshingPods || isPodsRefetching;
//             case 'logs':
//                 return isRefreshingLogs || isPodLogsRefetching;
//             default:
//                 return false;
//         }
//     };

//     const getCurrentTabRefreshButton = () => {
//         const isRefreshing = isCurrentTabRefreshing();

//         switch (activeTab) {
//             case 'overview':
//                 return (
//                     <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={refreshOverviewTab}
//                         disabled={isRefreshing}
//                         className="gap-1"
//                     >
//                         {isRefreshing ? (
//                             <>
//                                 <RefreshCw className="h-4 w-4 animate-spin" />
//                                 Refreshing...
//                             </>
//                         ) : (
//                             <>
//                                 <RefreshCw className="h-4 w-4" />
//                                 Refresh Overview
//                             </>
//                         )}
//                     </Button>
//                 );
//             case 'resources':
//                 return (
//                     <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={refreshResourcesTab}
//                         disabled={isRefreshing}
//                         className="gap-1"
//                     >
//                         {isRefreshing ? (
//                             <>
//                                 <RefreshCw className="h-4 w-4 animate-spin" />
//                                 Refreshing...
//                             </>
//                         ) : (
//                             <>
//                                 <RefreshCw className="h-4 w-4" />
//                                 Refresh Resources
//                             </>
//                         )}
//                     </Button>
//                 );
//             case 'pods':
//                 return (
//                     <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={refreshPodsTab}
//                         disabled={isRefreshing}
//                         className="gap-1"
//                     >
//                         {isRefreshing ? (
//                             <>
//                                 <RefreshCw className="h-4 w-4 animate-spin" />
//                                 Refreshing...
//                             </>
//                         ) : (
//                             <>
//                                 <RefreshCw className="h-4 w-4" />
//                                 Refresh Pods
//                             </>
//                         )}
//                     </Button>
//                 );
//             case 'logs':
//                 return (
//                     <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={refreshLogsTab}
//                         disabled={isRefreshing}
//                         className="gap-1"
//                     >
//                         {isRefreshing ? (
//                             <>
//                                 <RefreshCw className="h-4 w-4 animate-spin" />
//                                 Refreshing...
//                             </>
//                         ) : (
//                             <>
//                                 <RefreshCw className="h-4 w-4" />
//                                 Refresh Logs
//                             </>
//                         )}
//                     </Button>
//                 );
//             default:
//                 return null;
//         }
//     };

//     const isLoading =
//         isLoadingNodes ||
//         isLoadingResourceUsage ||
//         isLoadingResourceQuota ||
//         isLoadingPods;

//     return (
//         <div className="space-y-6">
//             <div className="flex items-center justify-between">
//                 <h3 className="text-lg font-medium">Demo Node</h3>
//                 <div className="flex gap-2">
//                     {getCurrentTabRefreshButton()}
//                     <Button
//                         variant="default"
//                         size="sm"
//                         onClick={refreshAllData}
//                         disabled={
//                             isLoading ||
//                             isNodesRefetching ||
//                             isResourceUsageRefetching ||
//                             isResourceQuotaRefetching ||
//                             isPodsRefetching ||
//                             isPodLogsRefetching
//                         }
//                         className="gap-1"
//                         aria-label="Refresh all node data"
//                     >
//                         {isLoading ||
//                         isNodesRefetching ||
//                         isResourceUsageRefetching ||
//                         isResourceQuotaRefetching ||
//                         isPodsRefetching ||
//                         isPodLogsRefetching ? (
//                             <>
//                                 <RefreshCw className="h-4 w-4 animate-spin" />
//                                 Refreshing All...
//                             </>
//                         ) : (
//                             <>
//                                 <RefreshCw className="h-4 w-4" />
//                                 Refresh All
//                             </>
//                         )}
//                     </Button>
//                 </div>
//             </div>

//             {isLoadingNodes ? (
//                 <LoadingIndicator message="Loading node information..." />
//             ) : selectedNode ? (
//                 <>
//                     <Tabs
//                         defaultValue="overview"
//                         className="w-full"
//                         onValueChange={setActiveTab}
//                     >
//                         <TabsList className="grid grid-cols-4 mb-4">
//                             <TabsTrigger value="overview">Overview</TabsTrigger>
//                             <TabsTrigger value="resources">
//                                 Resources
//                             </TabsTrigger>
//                             <TabsTrigger value="pods">Pods</TabsTrigger>
//                             <TabsTrigger value="logs">Logs</TabsTrigger>
//                         </TabsList>

//                         <TabsContent value="overview" className="space-y-6">
//                             {isRefreshingOverview ? (
//                                 <LoadingIndicator message="Refreshing overview..." />
//                             ) : (
//                                 <>
//                                     <Card>
//                                         <CardHeader className="pb-2">
//                                             <div className="flex items-center justify-between">
//                                                 <CardTitle className="text-base font-medium flex items-center gap-2">
//                                                     <Server className="h-4 w-4 text-blue-600" />
//                                                     Node Information
//                                                 </CardTitle>
//                                                 <Badge
//                                                     variant={
//                                                         selectedNode.state ===
//                                                         'Active'
//                                                             ? 'default'
//                                                             : selectedNode.state ===
//                                                               'Inactive'
//                                                             ? 'secondary'
//                                                             : selectedNode.state ===
//                                                               'Error'
//                                                             ? 'destructive'
//                                                             : 'outline'
//                                                     }
//                                                 >
//                                                     {selectedNode.state}
//                                                 </Badge>
//                                             </div>
//                                         </CardHeader>
//                                         <CardContent className="pt-4">
//                                             <div className="space-y-4">
//                                                 <div className="grid grid-cols-2 gap-4">
//                                                     <div>
//                                                         <p className="text-sm font-medium text-muted-foreground">
//                                                             Node Name
//                                                         </p>
//                                                         <p className="text-sm">
//                                                             {selectedNode.name}
//                                                         </p>
//                                                     </div>
//                                                     <div>
//                                                         <p className="text-sm font-medium text-muted-foreground">
//                                                             Node ID
//                                                         </p>
//                                                         <p className="font-mono text-sm">
//                                                             {selectedNode.id}
//                                                         </p>
//                                                     </div>
//                                                     <div>
//                                                         <p className="text-sm font-medium text-muted-foreground">
//                                                             Replica Count
//                                                         </p>
//                                                         <p className="text-sm">
//                                                             {
//                                                                 selectedNode.replicaNumber
//                                                             }
//                                                         </p>
//                                                     </div>
//                                                     <div>
//                                                         <p className="text-sm font-medium text-muted-foreground">
//                                                             Node Tier ID
//                                                         </p>
//                                                         <p className="text-sm">
//                                                             {
//                                                                 selectedNode.nodeTierId
//                                                             }
//                                                         </p>
//                                                     </div>
//                                                     <div>
//                                                         <p className="text-sm font-medium text-muted-foreground">
//                                                             Billing Interval
//                                                         </p>
//                                                         <p className="text-sm">
//                                                             {
//                                                                 selectedNode.interval
//                                                             }
//                                                         </p>
//                                                     </div>
//                                                     <div>
//                                                         <p className="text-sm font-medium text-muted-foreground">
//                                                             Expiration Date
//                                                         </p>
//                                                         <p className="text-sm">
//                                                             {new Date(
//                                                                 selectedNode.outdateAt
//                                                             ).toLocaleDateString()}
//                                                         </p>
//                                                     </div>
//                                                 </div>

//                                                 <div className="pt-2">
//                                                     <p className="text-sm font-medium text-muted-foreground mb-2">
//                                                         Resource Labels
//                                                     </p>
//                                                     <div className="flex flex-wrap gap-1">
//                                                         {selectedNode.resourceLabels.map(
//                                                             (label, index) => (
//                                                                 <Badge
//                                                                     key={index}
//                                                                     variant="outline"
//                                                                 >
//                                                                     {label}
//                                                                 </Badge>
//                                                             )
//                                                         )}
//                                                     </div>
//                                                 </div>

//                                                 <div className="flex gap-2 pt-4">
//                                                     <Button
//                                                         variant="outline"
//                                                         size="sm"
//                                                         className="gap-1"
//                                                         asChild
//                                                     >
//                                                         <a
//                                                             href={`https://console.apihub-official.duckdns.org/nodes/${selectedNode.id}`}
//                                                             target="_blank"
//                                                             rel="noopener noreferrer"
//                                                         >
//                                                             <ExternalLink className="h-3.5 w-3.5 mr-1" />
//                                                             Open Console
//                                                         </a>
//                                                     </Button>
//                                                     <Button
//                                                         variant="outline"
//                                                         size="sm"
//                                                         className="gap-1"
//                                                     >
//                                                         <Terminal className="h-3.5 w-3.5 mr-1" />
//                                                         Access Terminal
//                                                     </Button>
//                                                 </div>
//                                             </div>
//                                         </CardContent>
//                                     </Card>

//                                     <Card>
//                                         <CardHeader className="pb-2">
//                                             <CardTitle className="text-base font-medium flex items-center gap-2">
//                                                 <Globe className="h-4 w-4 text-blue-600" />
//                                                 Endpoints
//                                             </CardTitle>
//                                         </CardHeader>
//                                         <CardContent className="pt-4">
//                                             <div className="space-y-3">
//                                                 <div className="bg-muted p-3 rounded-md">
//                                                     <p className="text-sm font-medium mb-1">
//                                                         Subdomains
//                                                     </p>
//                                                     <div className="space-y-2">
//                                                         {selectedNode.subdomains.map(
//                                                             (
//                                                                 subdomain,
//                                                                 index
//                                                             ) => (
//                                                                 <div
//                                                                     key={index}
//                                                                     className="flex items-center gap-2"
//                                                                 >
//                                                                     <code className="text-sm font-mono bg-background px-2 py-1 rounded flex-1">
//                                                                         https://
//                                                                         {
//                                                                             subdomain
//                                                                         }
//                                                                     </code>
//                                                                     <Button
//                                                                         variant="ghost"
//                                                                         size="icon"
//                                                                         className="h-7 w-7"
//                                                                         onClick={() =>
//                                                                             window.open(
//                                                                                 `https://${subdomain}`,
//                                                                                 '_blank'
//                                                                             )
//                                                                         }
//                                                                     >
//                                                                         <ExternalLink className="h-3.5 w-3.5" />
//                                                                     </Button>
//                                                                 </div>
//                                                             )
//                                                         )}
//                                                     </div>
//                                                 </div>

//                                                 <div className="bg-muted p-3 rounded-md">
//                                                     <p className="text-sm font-medium mb-1">
//                                                         API Key
//                                                     </p>
//                                                     <div className="flex items-center gap-2">
//                                                         <code className="text-sm font-mono bg-background px-2 py-1 rounded flex-1">
//                                                             {
//                                                                 selectedNode.apiKey
//                                                             }
//                                                         </code>
//                                                         <Button
//                                                             variant="ghost"
//                                                             size="icon"
//                                                             className="h-7 w-7"
//                                                             onClick={copyApiKey}
//                                                         >
//                                                             <Copy className="h-3.5 w-3.5" />
//                                                         </Button>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </CardContent>
//                                     </Card>
//                                 </>
//                             )}
//                         </TabsContent>

//                         <TabsContent value="resources" className="space-y-6">
//                             {isRefreshingResources ? (
//                                 <LoadingIndicator message="Refreshing resource information..." />
//                             ) : (
//                                 <>
//                                     <Card>
//                                         <CardHeader className="pb-2">
//                                             <CardTitle className="text-base font-medium flex items-center gap-2">
//                                                 <Activity className="h-4 w-4 text-blue-600" />
//                                                 Current Resource Usage
//                                             </CardTitle>
//                                         </CardHeader>
//                                         <CardContent className="pt-4">
//                                             {isLoadingResourceUsage ? (
//                                                 <div className="space-y-4">
//                                                     <Skeleton className="h-16 w-full" />
//                                                     <Skeleton className="h-16 w-full" />
//                                                 </div>
//                                             ) : isResourceUsageError ? (
//                                                 <ErrorDisplay
//                                                     error={resourceUsageError}
//                                                     onRetry={
//                                                         refreshResourcesTab
//                                                     }
//                                                     title="Error Loading Resource Usage"
//                                                 />
//                                             ) : resourceUsage &&
//                                               resourceQuota ? (
//                                                 <div className="space-y-4">
//                                                     <div className="bg-muted p-3 rounded-md">
//                                                         <div className="flex justify-between mb-1">
//                                                             <p className="text-sm font-medium">
//                                                                 CPU Usage
//                                                             </p>
//                                                             <p className="text-sm">
//                                                                 {formatCpuUsage(
//                                                                     resourceUsage.totalCpuMillicores
//                                                                 )}
//                                                             </p>
//                                                         </div>
//                                                         <Progress
//                                                             value={calculatePercentage(
//                                                                 `${resourceUsage.totalCpuMillicores}m`,
//                                                                 resourceQuota
//                                                                     .hardLimits[
//                                                                     'limits.cpu'
//                                                                 ]
//                                                             )}
//                                                             className="h-2"
//                                                         />
//                                                         <p className="text-xs text-muted-foreground mt-1">
//                                                             Last updated:{' '}
//                                                             {new Date(
//                                                                 resourceUsage.retrievedAt
//                                                             ).toLocaleString()}
//                                                         </p>
//                                                     </div>

//                                                     <div className="bg-muted p-3 rounded-md">
//                                                         <div className="flex justify-between mb-1">
//                                                             <p className="text-sm font-medium">
//                                                                 Memory Usage
//                                                             </p>
//                                                             <p className="text-sm">
//                                                                 {formatMemoryUsage(
//                                                                     resourceUsage.totalMemoryMiB
//                                                                 )}
//                                                             </p>
//                                                         </div>
//                                                         <Progress
//                                                             value={calculatePercentage(
//                                                                 `${resourceUsage.totalMemoryMiB}Mi`,
//                                                                 resourceQuota
//                                                                     .hardLimits[
//                                                                     'limits.memory'
//                                                                 ]
//                                                             )}
//                                                             className="h-2"
//                                                         />
//                                                         <p className="text-xs text-muted-foreground mt-1">
//                                                             Last updated:{' '}
//                                                             {new Date(
//                                                                 resourceUsage.retrievedAt
//                                                             ).toLocaleString()}
//                                                         </p>
//                                                     </div>
//                                                 </div>
//                                             ) : (
//                                                 <NoDataDisplay
//                                                     message="Resource usage data not available"
//                                                     icon={
//                                                         <Activity className="h-5 w-5 text-muted-foreground" />
//                                                     }
//                                                 />
//                                             )}
//                                         </CardContent>
//                                     </Card>

//                                     <Card>
//                                         <CardHeader className="pb-2">
//                                             <CardTitle className="text-base font-medium flex items-center gap-2">
//                                                 <Scale className="h-4 w-4 text-blue-600" />
//                                                 Resource Quotas
//                                             </CardTitle>
//                                         </CardHeader>
//                                         <CardContent className="pt-4">
//                                             {isLoadingResourceQuota ? (
//                                                 <div className="space-y-4">
//                                                     <Skeleton className="h-16 w-full" />
//                                                     <Skeleton className="h-16 w-full" />
//                                                     <Skeleton className="h-16 w-full" />
//                                                 </div>
//                                             ) : isResourceQuotaError ? (
//                                                 <ErrorDisplay
//                                                     error={resourceQuotaError}
//                                                     onRetry={
//                                                         refreshResourcesTab
//                                                     }
//                                                     title="Error Loading Resource Quota"
//                                                 />
//                                             ) : resourceQuota ? (
//                                                 <div className="space-y-4">
//                                                     <div>
//                                                         <div className="flex justify-between mb-1">
//                                                             <p className="text-sm font-medium">
//                                                                 CPU Limits
//                                                             </p>
//                                                             <p className="text-sm">
//                                                                 {
//                                                                     resourceQuota
//                                                                         .usedResources[
//                                                                         'limits.cpu'
//                                                                     ]
//                                                                 }{' '}
//                                                                 /{' '}
//                                                                 {
//                                                                     resourceQuota
//                                                                         .hardLimits[
//                                                                         'limits.cpu'
//                                                                     ]
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                         <Progress
//                                                             value={calculatePercentage(
//                                                                 resourceQuota
//                                                                     .usedResources[
//                                                                     'limits.cpu'
//                                                                 ],
//                                                                 resourceQuota
//                                                                     .hardLimits[
//                                                                     'limits.cpu'
//                                                                 ]
//                                                             )}
//                                                             className="h-2"
//                                                         />
//                                                     </div>

//                                                     <div>
//                                                         <div className="flex justify-between mb-1">
//                                                             <p className="text-sm font-medium">
//                                                                 Memory Limits
//                                                             </p>
//                                                             <p className="text-sm">
//                                                                 {
//                                                                     resourceQuota
//                                                                         .usedResources[
//                                                                         'limits.memory'
//                                                                     ]
//                                                                 }{' '}
//                                                                 /{' '}
//                                                                 {
//                                                                     resourceQuota
//                                                                         .hardLimits[
//                                                                         'limits.memory'
//                                                                     ]
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                         <Progress
//                                                             value={calculatePercentage(
//                                                                 resourceQuota
//                                                                     .usedResources[
//                                                                     'limits.memory'
//                                                                 ],
//                                                                 resourceQuota
//                                                                     .hardLimits[
//                                                                     'limits.memory'
//                                                                 ]
//                                                             )}
//                                                             className="h-2"
//                                                         />
//                                                     </div>

//                                                     <div>
//                                                         <div className="flex justify-between mb-1">
//                                                             <p className="text-sm font-medium">
//                                                                 CPU Requests
//                                                             </p>
//                                                             <p className="text-sm">
//                                                                 {
//                                                                     resourceQuota
//                                                                         .usedResources[
//                                                                         'requests.cpu'
//                                                                     ]
//                                                                 }{' '}
//                                                                 /{' '}
//                                                                 {
//                                                                     resourceQuota
//                                                                         .hardLimits[
//                                                                         'requests.cpu'
//                                                                     ]
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                         <Progress
//                                                             value={calculatePercentage(
//                                                                 resourceQuota
//                                                                     .usedResources[
//                                                                     'requests.cpu'
//                                                                 ],
//                                                                 resourceQuota
//                                                                     .hardLimits[
//                                                                     'requests.cpu'
//                                                                 ]
//                                                             )}
//                                                             className="h-2"
//                                                         />
//                                                     </div>

//                                                     <div>
//                                                         <div className="flex justify-between mb-1">
//                                                             <p className="text-sm font-medium">
//                                                                 Memory Requests
//                                                             </p>
//                                                             <p className="text-sm">
//                                                                 {
//                                                                     resourceQuota
//                                                                         .usedResources[
//                                                                         'requests.memory'
//                                                                     ]
//                                                                 }{' '}
//                                                                 /{' '}
//                                                                 {
//                                                                     resourceQuota
//                                                                         .hardLimits[
//                                                                         'requests.memory'
//                                                                     ]
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                         <Progress
//                                                             value={calculatePercentage(
//                                                                 resourceQuota
//                                                                     .usedResources[
//                                                                     'requests.memory'
//                                                                 ],
//                                                                 resourceQuota
//                                                                     .hardLimits[
//                                                                     'requests.memory'
//                                                                 ]
//                                                             )}
//                                                             className="h-2"
//                                                         />
//                                                     </div>

//                                                     <div>
//                                                         <div className="flex justify-between mb-1">
//                                                             <p className="text-sm font-medium">
//                                                                 Pods
//                                                             </p>
//                                                             <p className="text-sm">
//                                                                 {
//                                                                     resourceQuota
//                                                                         .usedResources
//                                                                         .pods
//                                                                 }{' '}
//                                                                 /{' '}
//                                                                 {
//                                                                     resourceQuota
//                                                                         .hardLimits
//                                                                         .pods
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                         <Progress
//                                                             value={calculatePercentage(
//                                                                 resourceQuota
//                                                                     .usedResources
//                                                                     .pods,
//                                                                 resourceQuota
//                                                                     .hardLimits
//                                                                     .pods
//                                                             )}
//                                                             className="h-2"
//                                                         />
//                                                     </div>

//                                                     <div className="text-xs text-muted-foreground mt-2">
//                                                         Quota created:{' '}
//                                                         {new Date(
//                                                             resourceQuota.creationTimestamp
//                                                         ).toLocaleString()}
//                                                     </div>
//                                                 </div>
//                                             ) : (
//                                                 <NoDataDisplay
//                                                     message="Resource quota data not available"
//                                                     icon={
//                                                         <Scale className="h-5 w-5 text-muted-foreground" />
//                                                     }
//                                                 />
//                                             )}
//                                         </CardContent>
//                                     </Card>
//                                 </>
//                             )}
//                         </TabsContent>

//                         <TabsContent value="pods" className="space-y-6">
//                             {isRefreshingPods ? (
//                                 <LoadingIndicator message="Refreshing pod information..." />
//                             ) : (
//                                 <Card>
//                                     <CardHeader className="pb-2">
//                                         <CardTitle className="text-base font-medium flex items-center gap-2">
//                                             <Cpu className="h-4 w-4 text-blue-600" />
//                                             Running Pods
//                                         </CardTitle>
//                                     </CardHeader>
//                                     <CardContent className="pt-4">
//                                         {isLoadingPods ? (
//                                             <div className="space-y-3">
//                                                 <Skeleton className="h-16 w-full" />
//                                                 <Skeleton className="h-16 w-full" />
//                                             </div>
//                                         ) : isPodsError ? (
//                                             <ErrorDisplay
//                                                 error={podsError}
//                                                 onRetry={refreshPodsTab}
//                                                 title="Error Loading Pods"
//                                             />
//                                         ) : pods && pods.length > 0 ? (
//                                             <div className="space-y-3">
//                                                 {pods.map((pod, index) => (
//                                                     <div
//                                                         key={index}
//                                                         className={`p-3 border rounded-md hover:bg-muted/50 transition-colors cursor-pointer ${
//                                                             selectedPod ===
//                                                             `${pod.name} - ${pod.status}`
//                                                                 ? 'bg-muted border-primary'
//                                                                 : ''
//                                                         }`}
//                                                         onClick={() =>
//                                                             handlePodChange(
//                                                                 `${pod.name} - ${pod.status}`
//                                                             )
//                                                         }
//                                                     >
//                                                         <div className="flex items-center justify-between">
//                                                             <div className="flex items-center gap-2">
//                                                                 {pod.name.includes(
//                                                                     'database'
//                                                                 ) ? (
//                                                                     <Database className="h-4 w-4 text-blue-600" />
//                                                                 ) : (
//                                                                     <Code className="h-4 w-4 text-purple-600" />
//                                                                 )}
//                                                                 <span className="font-medium font-mono text-sm">
//                                                                     {pod.name}
//                                                                 </span>
//                                                             </div>
//                                                             <Badge
//                                                                 variant={
//                                                                     pod.status ===
//                                                                     'Running'
//                                                                         ? 'default'
//                                                                         : 'secondary'
//                                                                 }
//                                                             >
//                                                                 {pod.status}
//                                                             </Badge>
//                                                         </div>
//                                                         <div className="mt-2 text-xs text-muted-foreground">
//                                                             Click to view logs
//                                                         </div>
//                                                     </div>
//                                                 ))}
//                                             </div>
//                                         ) : (
//                                             <NoDataDisplay
//                                                 message="No pods are currently running"
//                                                 icon={
//                                                     <Cpu className="h-5 w-5 text-muted-foreground" />
//                                                 }
//                                             />
//                                         )}
//                                     </CardContent>
//                                 </Card>
//                             )}
//                         </TabsContent>

//                         <TabsContent value="logs" className="space-y-6">
//                             {isRefreshingLogs ? (
//                                 <LoadingIndicator message="Refreshing pod logs..." />
//                             ) : (
//                                 <>
//                                     <Card>
//                                         <CardHeader className="pb-2">
//                                             <div className="flex justify-between items-center">
//                                                 <CardTitle className="text-base font-medium flex items-center gap-2">
//                                                     <FileText className="h-4 w-4 text-blue-600" />
//                                                     Pod Logs
//                                                 </CardTitle>
//                                                 <div className="flex items-center gap-2">
//                                                     {pods &&
//                                                         pods.length > 0 && (
//                                                             <Select
//                                                                 value={
//                                                                     selectedPod
//                                                                 }
//                                                                 onValueChange={
//                                                                     handlePodChange
//                                                                 }
//                                                             >
//                                                                 <SelectTrigger className="w-[200px]">
//                                                                     <SelectValue placeholder="Select a pod" />
//                                                                 </SelectTrigger>
//                                                                 <SelectContent>
//                                                                     {pods.map(
//                                                                         (
//                                                                             pod,
//                                                                             index
//                                                                         ) => (
//                                                                             <SelectItem
//                                                                                 key={
//                                                                                     index
//                                                                                 }
//                                                                                 value={`${pod.name} - ${pod.status}`}
//                                                                             >
//                                                                                 {
//                                                                                     pod.name
//                                                                                 }{' '}
//                                                                                 -{' '}
//                                                                                 {
//                                                                                     pod.status
//                                                                                 }
//                                                                             </SelectItem>
//                                                                         )
//                                                                     )}
//                                                                 </SelectContent>
//                                                             </Select>
//                                                         )}
//                                                     <Button
//                                                         variant="outline"
//                                                         size="sm"
//                                                         onClick={refreshLogsTab}
//                                                         disabled={
//                                                             isLoadingPodLogs ||
//                                                             !selectedPodName
//                                                         }
//                                                     >
//                                                         <RefreshCw
//                                                             className={`h-4 w-4 mr-1 ${
//                                                                 isLoadingPodLogs
//                                                                     ? 'animate-spin'
//                                                                     : ''
//                                                             }`}
//                                                         />
//                                                         Refresh
//                                                     </Button>
//                                                 </div>
//                                             </div>
//                                         </CardHeader>
//                                         <CardContent className="pt-4">
//                                             {isLoadingPodLogs ? (
//                                                 <div className="flex items-center justify-center py-8">
//                                                     <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
//                                                     <span className="ml-2 text-muted-foreground">
//                                                         Loading logs...
//                                                     </span>
//                                                 </div>
//                                             ) : isPodLogsError ? (
//                                                 <ErrorDisplay
//                                                     error={podLogsError}
//                                                     onRetry={refreshLogsTab}
//                                                     title="Error Loading Pod Logs"
//                                                     showRetry={
//                                                         !!selectedPodName
//                                                     }
//                                                 />
//                                             ) : podLogs ? (
//                                                 <div>
//                                                     <div className="bg-black text-white p-4 rounded-md font-mono text-sm h-80 overflow-auto whitespace-pre-wrap">
//                                                         {podLogs.logs}
//                                                     </div>
//                                                     <div className="mt-2 text-xs text-muted-foreground">
//                                                         Retrieved at:{' '}
//                                                         {new Date(
//                                                             podLogs.retrievedAt
//                                                         ).toLocaleString()}
//                                                     </div>
//                                                 </div>
//                                             ) : (
//                                                 <div className="text-center py-4 text-muted-foreground">
//                                                     {selectedPod
//                                                         ? 'No logs available for the selected pod'
//                                                         : 'Select a pod to view logs'}
//                                                 </div>
//                                             )}
//                                         </CardContent>
//                                     </Card>

//                                     <Card>
//                                         <CardHeader className="pb-2">
//                                             <CardTitle className="text-base font-medium flex items-center gap-2">
//                                                 <Clock className="h-4 w-4 text-blue-600" />
//                                                 Node Timeline
//                                             </CardTitle>
//                                         </CardHeader>
//                                         <CardContent className="pt-4">
//                                             <div className="space-y-3">
//                                                 <div className="flex items-start gap-3 p-3 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded-r-md">
//                                                     <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
//                                                     <div>
//                                                         <p className="font-medium">
//                                                             Node Created
//                                                         </p>
//                                                         <p className="text-sm text-muted-foreground">
//                                                             Node was
//                                                             successfully created
//                                                         </p>
//                                                         <p className="text-xs text-muted-foreground mt-1">
//                                                             {new Date(
//                                                                 selectedNode.createdAt
//                                                             ).toLocaleString()}
//                                                         </p>
//                                                     </div>
//                                                 </div>
//                                                 <div className="flex items-start gap-3 p-3 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded-r-md">
//                                                     <Activity className="h-5 w-5 text-blue-600 mt-0.5" />
//                                                     <div>
//                                                         <p className="font-medium">
//                                                             Node Updated
//                                                         </p>
//                                                         <p className="text-sm text-muted-foreground">
//                                                             Node configuration
//                                                             was last updated
//                                                         </p>
//                                                         <p className="text-xs text-muted-foreground mt-1">
//                                                             {new Date(
//                                                                 selectedNode.updatedAt
//                                                             ).toLocaleString()}
//                                                         </p>
//                                                     </div>
//                                                 </div>
//                                                 <div className="flex items-start gap-3 p-3 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 rounded-r-md">
//                                                     <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
//                                                     <div>
//                                                         <p className="font-medium">
//                                                             Node Expiration
//                                                         </p>
//                                                         <p className="text-sm text-muted-foreground">
//                                                             Node will expire on
//                                                             this date
//                                                         </p>
//                                                         <p className="text-xs text-muted-foreground mt-1">
//                                                             {new Date(
//                                                                 selectedNode.outdateAt
//                                                             ).toLocaleString()}
//                                                         </p>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </CardContent>
//                                     </Card>
//                                 </>
//                             )}
//                         </TabsContent>
//                     </Tabs>
//                 </>
//             ) : (
//                 <Alert>
//                     <AlertCircle className="h-4 w-4" />
//                     <AlertTitle>Node Not Found</AlertTitle>
//                     <AlertDescription>
//                         No node was found with ID "{data.demoNodeId}". The demo
//                         node may have been deleted or is not accessible.
//                     </AlertDescription>
//                 </Alert>
//             )}
//         </div>
//     );
// };
import type React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    ExternalLink,
    Server,
    RefreshCw,
    AlertCircle,
    Globe,
    Activity,
    Cpu,
    FileText,
    Database,
    Code,
    CheckCircle,
    Scale,
    Clock,
    XCircle,
    Info,
    Link2 as LinkIcon,
} from 'lucide-react';
import type { ApiSchemaType } from '@/validation/apiSchema';
import { useState, useEffect, useMemo } from 'react';
import { toast } from '@/hooks/use-toast';
import { NodeSchemaType } from '@/validation/nodetierSchema';
import {
    useMyNodes,
    useResourceQuota,
    useResourceUsage,
    usePods,
    usePodLogs,
} from '@/hooks/use-node';
import { parseResourceValue } from '@/lib/utils';

// Loading indicator component
const LoadingIndicator = ({ message = 'Loading...' }: { message?: string }) => (
    <div className="flex items-center justify-center py-8">
        <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
        <span className="ml-2 text-muted-foreground">{message}</span>
    </div>
);

// Error display component
const ErrorDisplay = ({
    error,
    onRetry,
    title = 'Error',
    showRetry = true,
}: {
    error: Error | unknown;
    onRetry?: () => void;
    title?: string;
    showRetry?: boolean;
}) => (
    <Alert variant="destructive" className="my-4">
        <div className="flex items-start">
            <XCircle className="h-5 w-5 mt-0.5" />
            <div className="ml-2">
                <AlertTitle>{title}</AlertTitle>
                <AlertDescription className="mt-1">
                    {error instanceof Error
                        ? error.message
                        : 'An unexpected error occurred'}
                    {showRetry && onRetry && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onRetry}
                            className="mt-2"
                        >
                            <RefreshCw className="h-3.5 w-3.5 mr-1" />
                            Try Again
                        </Button>
                    )}
                </AlertDescription>
            </div>
        </div>
    </Alert>
);

// No data display component
const NoDataDisplay = ({
    message,
    icon = <Info className="h-5 w-5" />,
}: {
    message: string;
    icon?: React.ReactNode;
}) => (
    <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="bg-muted rounded-full p-3 mb-3">{icon}</div>
        <p className="text-muted-foreground">{message}</p>
    </div>
);

interface DemoNodeTabProps {
    data: ApiSchemaType;
}

export const DemoNodeTab = ({ data }: DemoNodeTabProps) => {
    const [selectedPod, setSelectedPod] = useState<string>('');
    const [activeTab, setActiveTab] = useState<string>('overview');
    const [isRefreshingOverview, setIsRefreshingOverview] = useState(false);
    const [isRefreshingResources, setIsRefreshingResources] = useState(false);
    const [isRefreshingPods, setIsRefreshingPods] = useState(false);
    const [isRefreshingLogs, setIsRefreshingLogs] = useState(false);

    const {
        data: nodesData,
        isLoading: isLoadingNodes,
        refetch: refetchNodes,
        isFetching: isNodesRefetching,
        isError: isNodesError,
        error: nodesError,
    } = useMyNodes();
    const nodeMap = useMemo(() => {
        const map = new Map<string, NodeSchemaType>();
        if (nodesData) {
            nodesData.forEach((node) => {
                if (node.id) {
                    map.set(node.id, node);
                }
            });
        }
        return map;
    }, [nodesData]);

    const selectedNode = data.demoNodeId ? nodeMap.get(data.demoNodeId) : null;

    const {
        data: resourceUsage,
        isLoading: isLoadingResourceUsage,
        refetch: refetchResourceUsage,
        isError: isResourceUsageError,
        error: resourceUsageError,
        isFetching: isResourceUsageRefetching,
    } = useResourceUsage(selectedNode?.id);

    const {
        data: resourceQuota,
        isLoading: isLoadingResourceQuota,
        refetch: refetchResourceQuota,
        isError: isResourceQuotaError,
        error: resourceQuotaError,
        isFetching: isResourceQuotaRefetching,
    } = useResourceQuota(selectedNode?.id);

    const {
        data: pods,
        isLoading: isLoadingPods,
        refetch: refetchPods,
        isError: isPodsError,
        error: podsError,
        isFetching: isPodsRefetching,
    } = usePods(selectedNode?.id, data.id);

    // Kiểm tra trạng thái endpoint
    const isEndpointReady = useMemo(() => {
        if (!pods || pods.length === 0) return false;
        return pods.every((pod) => pod.status?.toLowerCase() === 'running');
    }, [pods]);

    const selectedPodName = selectedPod ? selectedPod.split(' - ')[0] : '';

    const {
        data: podLogs,
        isLoading: isLoadingPodLogs,
        refetch: refetchPodLogs,
        isError: isPodLogsError,
        error: podLogsError,
        isFetching: isPodLogsRefetching,
    } = usePodLogs(selectedNode?.id, selectedPodName);

    useEffect(() => {
        if (pods && pods.length > 0 && !selectedPod) {
            setSelectedPod(`${pods[0].name} - ${pods[0].status}`);
        }
    }, [pods, selectedPod]);

    const refreshAllData = () => {
        toast({
            title: 'Refreshing data',
            description: 'Fetching the latest node information...',
        });

        setIsRefreshingOverview(true);
        setIsRefreshingResources(true);
        setIsRefreshingPods(true);
        setIsRefreshingLogs(true);

        refetchNodes().then(() => setIsRefreshingOverview(false));

        if (selectedNode?.id) {
            refetchResourceUsage().then(() => setIsRefreshingResources(false));
            refetchResourceQuota().then(() => setIsRefreshingResources(false));
            refetchPods().then(() => setIsRefreshingPods(false));

            if (selectedPodName) {
                refetchPodLogs().then(() => setIsRefreshingLogs(false));
            } else {
                setIsRefreshingLogs(false);
            }
        } else {
            setIsRefreshingResources(false);
            setIsRefreshingPods(false);
            setIsRefreshingLogs(false);
        }
    };

    const refreshOverviewTab = () => {
        if (isNodesRefetching || isPodsRefetching) return;

        setIsRefreshingOverview(true);
        Promise.all([refetchNodes(), refetchPods()]).then(() => {
            setIsRefreshingOverview(false);
            toast({
                title: 'Overview refreshed',
                description: 'Node information has been updated',
            });
        });
    };

    const refreshResourcesTab = () => {
        setIsRefreshingResources(true);
        Promise.all([refetchResourceUsage(), refetchResourceQuota()]).then(
            () => {
                setIsRefreshingResources(false);
                toast({
                    title: 'Resources refreshed',
                    description: 'Resource usage information has been updated',
                });
            }
        );
    };

    const refreshPodsTab = () => {
        setIsRefreshingPods(true);
        refetchPods().then(() => {
            setIsRefreshingPods(false);
            toast({
                title: 'Pods refreshed',
                description: 'Pod information has been updated',
            });
        });
    };

    const refreshLogsTab = () => {
        setIsRefreshingLogs(true);
        refetchPodLogs().then(() => {
            setIsRefreshingLogs(false);
            toast({
                title: 'Logs refreshed',
                description: 'Pod logs have been updated',
            });
        });
    };

    const handlePodChange = (podName: string) => {
        setSelectedPod(podName);
        setIsRefreshingLogs(true);
        refetchPodLogs().then(() => setIsRefreshingLogs(false));
    };

    const formatCpuUsage = (milliCores: number) => {
        return `${milliCores.toFixed(2)} millicores`;
    };

    const formatMemoryUsage = (memoryMiB: number) => {
        if (memoryMiB < 1024) {
            return `${memoryMiB.toFixed(2)} MiB`;
        } else {
            return `${(memoryMiB / 1024).toFixed(2)} GiB`;
        }
    };

    const calculatePercentage = (used: string, limit: string): number => {
        const usedValue = parseResourceValue(used);
        const limitValue = parseResourceValue(limit);
        if (limitValue === 0) return 0;
        return Math.min((usedValue / limitValue) * 100, 100);
    };

    if (!data.demoNodeId) {
        return (
            <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>No Demo Node Available</AlertTitle>
                <AlertDescription>
                    This API does not have a demo node configured. Demo nodes
                    allow you to test the API in a sandbox environment.
                </AlertDescription>
            </Alert>
        );
    }

    if (isNodesError) {
        return (
            <ErrorDisplay
                error={nodesError}
                onRetry={refetchNodes}
                title="Error Loading Node Data"
            />
        );
    }

    const isCurrentTabRefreshing = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    isRefreshingOverview ||
                    isNodesRefetching ||
                    isPodsRefetching
                );
            case 'resources':
                return (
                    isRefreshingResources ||
                    isResourceUsageRefetching ||
                    isResourceQuotaRefetching
                );
            case 'pods':
                return isRefreshingPods || isPodsRefetching;
            case 'logs':
                return isRefreshingLogs || isPodLogsRefetching;
            default:
                return false;
        }
    };

    const getCurrentTabRefreshButton = () => {
        const isRefreshing = isCurrentTabRefreshing();

        switch (activeTab) {
            case 'overview':
                return (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={refreshOverviewTab}
                        disabled={isRefreshing}
                        className="gap-1"
                    >
                        {isRefreshing ? (
                            <>
                                <RefreshCw className="h-4 w-4 animate-spin" />
                                Refreshing...
                            </>
                        ) : (
                            <>
                                <RefreshCw className="h-4 w-4" />
                                Refresh Overview
                            </>
                        )}
                    </Button>
                );
            case 'resources':
                return (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={refreshResourcesTab}
                        disabled={isRefreshing}
                        className="gap-1"
                    >
                        {isRefreshing ? (
                            <>
                                <RefreshCw className="h-4 w-4 animate-spin" />
                                Refreshing...
                            </>
                        ) : (
                            <>
                                <RefreshCw className="h-4 w-4" />
                                Refresh Resources
                            </>
                        )}
                    </Button>
                );
            case 'pods':
                return (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={refreshPodsTab}
                        disabled={isRefreshing}
                        className="gap-1"
                    >
                        {isRefreshing ? (
                            <>
                                <RefreshCw className="h-4 w-4 animate-spin" />
                                Refreshing...
                            </>
                        ) : (
                            <>
                                <RefreshCw className="h-4 w-4" />
                                Refresh Pods
                            </>
                        )}
                    </Button>
                );
            case 'logs':
                return (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={refreshLogsTab}
                        disabled={isRefreshing}
                        className="gap-1"
                    >
                        {isRefreshing ? (
                            <>
                                <RefreshCw className="h-4 w-4 animate-spin" />
                                Refreshing...
                            </>
                        ) : (
                            <>
                                <RefreshCw className="h-4 w-4" />
                                Refresh Logs
                            </>
                        )}
                    </Button>
                );
            default:
                return null;
        }
    };

    const isLoading =
        isLoadingNodes ||
        isLoadingResourceUsage ||
        isLoadingResourceQuota ||
        isLoadingPods;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Demo Node</h3>
                <div className="flex gap-2">
                    {getCurrentTabRefreshButton()}
                    <Button
                        variant="default"
                        size="sm"
                        onClick={refreshAllData}
                        disabled={
                            isLoading ||
                            isNodesRefetching ||
                            isResourceUsageRefetching ||
                            isResourceQuotaRefetching ||
                            isPodsRefetching ||
                            isPodLogsRefetching
                        }
                        className="gap-1"
                        aria-label="Refresh all node data"
                    >
                        {isLoading ||
                        isNodesRefetching ||
                        isResourceUsageRefetching ||
                        isResourceQuotaRefetching ||
                        isPodsRefetching ||
                        isPodLogsRefetching ? (
                            <>
                                <RefreshCw className="h-4 w-4 animate-spin" />
                                Refreshing All...
                            </>
                        ) : (
                            <>
                                <RefreshCw className="h-4 w-4" />
                                Refresh All
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {isLoadingNodes ? (
                <LoadingIndicator message="Loading node information..." />
            ) : selectedNode ? (
                <>
                    <Tabs
                        defaultValue="overview"
                        className="w-full"
                        onValueChange={setActiveTab}
                    >
                        <TabsList className="grid grid-cols-4 mb-4">
                            <TabsTrigger value="overview">Overview</TabsTrigger>
                            <TabsTrigger value="resources">
                                Resources
                            </TabsTrigger>
                            <TabsTrigger value="pods">Pods</TabsTrigger>
                            <TabsTrigger value="logs">Logs</TabsTrigger>
                        </TabsList>

                        <TabsContent value="overview" className="space-y-6">
                            {isRefreshingOverview ||
                            isNodesRefetching ||
                            isPodsRefetching ? (
                                <LoadingIndicator message="Refreshing overview..." />
                            ) : (
                                <>
                                    {/* Endpoint Status */}
                                    <div className="bg-gray-50 p-4 rounded-md">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <LinkIcon className="w-4 h-4 text-gray-500" />
                                                <span className="font-medium">
                                                    Endpoint Status
                                                </span>
                                            </div>
                                            <Badge
                                                className={
                                                    isEndpointReady
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }
                                            >
                                                {isEndpointReady
                                                    ? 'Enabled'
                                                    : 'Disabled'}
                                            </Badge>
                                        </div>
                                        {!isEndpointReady && (
                                            <p className="text-sm text-gray-500 mt-2">
                                                The endpoint is being deployed.
                                                Please wait until all pods are
                                                running or click Refresh to
                                                check status.
                                            </p>
                                        )}
                                    </div>

                                    <Card>
                                        <CardHeader className="pb-2">
                                            <div className="flex items-center justify-between">
                                                <CardTitle className="text-base font-medium flex items-center gap-2">
                                                    <Server className="h-4 w-4 text-blue-600" />
                                                    Node Information
                                                </CardTitle>
                                                <Badge
                                                    variant={
                                                        selectedNode.state ===
                                                        'Active'
                                                            ? 'default'
                                                            : selectedNode.state ===
                                                              'Inactive'
                                                            ? 'secondary'
                                                            : selectedNode.state ===
                                                              'Removed'
                                                            ? 'destructive'
                                                            : 'outline'
                                                    }
                                                >
                                                    {selectedNode.state}
                                                </Badge>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-4">
                                            <div className="space-y-4">
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <p className="text-sm font-medium text-muted-foreground">
                                                            Node Name
                                                        </p>
                                                        <p className="text-sm">
                                                            {selectedNode.name}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-muted-foreground">
                                                            Node ID
                                                        </p>
                                                        <p className="font-mono text-sm">
                                                            {selectedNode.id}
                                                        </p>
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-medium text-muted-foreground">
                                                            Billing Interval
                                                        </p>
                                                        <p className="text-sm">
                                                            {
                                                                selectedNode.interval
                                                            }
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-muted-foreground">
                                                            Expiration Date
                                                        </p>
                                                        <p className="text-sm">
                                                            {new Date(
                                                                selectedNode.outdateAt
                                                            ).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-base font-medium flex items-center gap-2">
                                                <Globe className="h-4 w-4 text-blue-600" />
                                                Endpoints
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="pt-4">
                                            <div className="space-y-3">
                                                <div className="bg-muted p-3 rounded-md">
                                                    <p className="text-sm font-medium mb-1">
                                                        Subdomains
                                                    </p>
                                                    <div className="space-y-2">
                                                        {selectedNode.subdomains.map(
                                                            (
                                                                subdomain,
                                                                index
                                                            ) => (
                                                                <div
                                                                    key={index}
                                                                    className="flex items-center gap-2"
                                                                >
                                                                    <code className="text-sm font-mono bg-background px-2 py-1 rounded flex-1">
                                                                        https://
                                                                        {
                                                                            subdomain
                                                                        }
                                                                    </code>
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="icon"
                                                                        className="h-7 w-7"
                                                                        onClick={() =>
                                                                            window.open(
                                                                                `https://${subdomain}`,
                                                                                '_blank'
                                                                            )
                                                                        }
                                                                    >
                                                                        <ExternalLink className="h-3.5 w-3.5" />
                                                                    </Button>
                                                                </div>
                                                            )
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </>
                            )}
                        </TabsContent>

                        <TabsContent value="resources" className="space-y-6">
                            {isRefreshingResources ? (
                                <LoadingIndicator message="Refreshing resource information..." />
                            ) : (
                                <>
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-base font-medium flex items-center gap-2">
                                                <Activity className="h-4 w-4 text-blue-600" />
                                                Current Resource Usage
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="pt-4">
                                            {isLoadingResourceUsage ? (
                                                <div className="space-y-4">
                                                    <Skeleton className="h-16 w-full" />
                                                    <Skeleton className="h-16 w-full" />
                                                </div>
                                            ) : isResourceUsageError ? (
                                                <ErrorDisplay
                                                    error={resourceUsageError}
                                                    onRetry={
                                                        refreshResourcesTab
                                                    }
                                                    title="Error Loading Resource Usage"
                                                />
                                            ) : resourceUsage &&
                                              resourceQuota ? (
                                                <div className="space-y-4">
                                                    <div className="bg-muted p-3 rounded-md">
                                                        <div className="flex justify-between mb-1">
                                                            <p className="text-sm font-medium">
                                                                CPU Usage
                                                            </p>
                                                            <p className="text-sm">
                                                                {formatCpuUsage(
                                                                    resourceUsage.totalCpuMillicores
                                                                )}
                                                            </p>
                                                        </div>
                                                        <Progress
                                                            value={calculatePercentage(
                                                                `${resourceUsage.totalCpuMillicores}m`,
                                                                resourceQuota
                                                                    .hardLimits[
                                                                    'limits.cpu'
                                                                ]
                                                            )}
                                                            className="h-2"
                                                        />
                                                        <p className="text-xs text-muted-foreground mt-1">
                                                            Last updated:{' '}
                                                            {new Date(
                                                                resourceUsage.retrievedAt
                                                            ).toLocaleString()}
                                                        </p>
                                                    </div>

                                                    <div className="bg-muted p-3 rounded-md">
                                                        <div className="flex justify-between mb-1">
                                                            <p className="text-sm font-medium">
                                                                Memory Usage
                                                            </p>
                                                            <p className="text-sm">
                                                                {formatMemoryUsage(
                                                                    resourceUsage.totalMemoryMiB
                                                                )}
                                                            </p>
                                                        </div>
                                                        <Progress
                                                            value={calculatePercentage(
                                                                `${resourceUsage.totalMemoryMiB}Mi`,
                                                                resourceQuota
                                                                    .hardLimits[
                                                                    'limits.memory'
                                                                ]
                                                            )}
                                                            className="h-2"
                                                        />
                                                        <p className="text-xs text-muted-foreground mt-1">
                                                            Last updated:{' '}
                                                            {new Date(
                                                                resourceUsage.retrievedAt
                                                            ).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </div>
                                            ) : (
                                                <NoDataDisplay
                                                    message="Resource usage data not available"
                                                    icon={
                                                        <Activity className="h-5 w-5 text-muted-foreground" />
                                                    }
                                                />
                                            )}
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-base font-medium flex items-center gap-2">
                                                <Scale className="h-4 w-4 text-blue-600" />
                                                Resource Quotas
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="pt-4">
                                            {isLoadingResourceQuota ? (
                                                <div className="space-y-4">
                                                    <Skeleton className="h-16 w-full" />
                                                    <Skeleton className="h-16 w-full" />
                                                    <Skeleton className="h-16 w-full" />
                                                </div>
                                            ) : isResourceQuotaError ? (
                                                <ErrorDisplay
                                                    error={resourceQuotaError}
                                                    onRetry={
                                                        refreshResourcesTab
                                                    }
                                                    title="Error Loading Resource Quota"
                                                />
                                            ) : resourceQuota ? (
                                                <div className="space-y-4">
                                                    <div>
                                                        <div className="flex justify-between mb-1">
                                                            <p className="text-sm font-medium">
                                                                CPU Limits
                                                            </p>
                                                            <p className="text-sm">
                                                                {
                                                                    resourceQuota
                                                                        .usedResources[
                                                                        'limits.cpu'
                                                                    ]
                                                                }{' '}
                                                                /{' '}
                                                                {
                                                                    resourceQuota
                                                                        .hardLimits[
                                                                        'limits.cpu'
                                                                    ]
                                                                }
                                                            </p>
                                                        </div>
                                                        <Progress
                                                            value={calculatePercentage(
                                                                resourceQuota
                                                                    .usedResources[
                                                                    'limits.cpu'
                                                                ],
                                                                resourceQuota
                                                                    .hardLimits[
                                                                    'limits.cpu'
                                                                ]
                                                            )}
                                                            className="h-2"
                                                        />
                                                    </div>

                                                    <div>
                                                        <div className="flex justify-between mb-1">
                                                            <p className="text-sm font-medium">
                                                                Memory Limits
                                                            </p>
                                                            <p className="text-sm">
                                                                {
                                                                    resourceQuota
                                                                        .usedResources[
                                                                        'limits.memory'
                                                                    ]
                                                                }{' '}
                                                                /{' '}
                                                                {
                                                                    resourceQuota
                                                                        .hardLimits[
                                                                        'limits.memory'
                                                                    ]
                                                                }
                                                            </p>
                                                        </div>
                                                        <Progress
                                                            value={calculatePercentage(
                                                                resourceQuota
                                                                    .usedResources[
                                                                    'limits.memory'
                                                                ],
                                                                resourceQuota
                                                                    .hardLimits[
                                                                    'limits.memory'
                                                                ]
                                                            )}
                                                            className="h-2"
                                                        />
                                                    </div>

                                                    <div>
                                                        <div className="flex justify-between mb-1">
                                                            <p className="text-sm font-medium">
                                                                CPU Requests
                                                            </p>
                                                            <p className="text-sm">
                                                                {
                                                                    resourceQuota
                                                                        .usedResources[
                                                                        'requests.cpu'
                                                                    ]
                                                                }{' '}
                                                                /{' '}
                                                                {
                                                                    resourceQuota
                                                                        .hardLimits[
                                                                        'requests.cpu'
                                                                    ]
                                                                }
                                                            </p>
                                                        </div>
                                                        <Progress
                                                            value={calculatePercentage(
                                                                resourceQuota
                                                                    .usedResources[
                                                                    'requests.cpu'
                                                                ],
                                                                resourceQuota
                                                                    .hardLimits[
                                                                    'requests.cpu'
                                                                ]
                                                            )}
                                                            className="h-2"
                                                        />
                                                    </div>

                                                    <div>
                                                        <div className="flex justify-between mb-1">
                                                            <p className="text-sm font-medium">
                                                                Memory Requests
                                                            </p>
                                                            <p className="text-sm">
                                                                {
                                                                    resourceQuota
                                                                        .usedResources[
                                                                        'requests.memory'
                                                                    ]
                                                                }{' '}
                                                                /{' '}
                                                                {
                                                                    resourceQuota
                                                                        .hardLimits[
                                                                        'requests.memory'
                                                                    ]
                                                                }
                                                            </p>
                                                        </div>
                                                        <Progress
                                                            value={calculatePercentage(
                                                                resourceQuota
                                                                    .usedResources[
                                                                    'requests.memory'
                                                                ],
                                                                resourceQuota
                                                                    .hardLimits[
                                                                    'requests.memory'
                                                                ]
                                                            )}
                                                            className="h-2"
                                                        />
                                                    </div>

                                                    <div>
                                                        <div className="flex justify-between mb-1">
                                                            <p className="text-sm font-medium">
                                                                Pods
                                                            </p>
                                                            <p className="text-sm">
                                                                {
                                                                    resourceQuota
                                                                        .usedResources
                                                                        .pods
                                                                }{' '}
                                                                /{' '}
                                                                {
                                                                    resourceQuota
                                                                        .hardLimits
                                                                        .pods
                                                                }
                                                            </p>
                                                        </div>
                                                        <Progress
                                                            value={calculatePercentage(
                                                                resourceQuota
                                                                    .usedResources
                                                                    .pods,
                                                                resourceQuota
                                                                    .hardLimits
                                                                    .pods
                                                            )}
                                                            className="h-2"
                                                        />
                                                    </div>

                                                    <div className="text-xs text-muted-foreground mt-2">
                                                        Quota created:{' '}
                                                        {new Date(
                                                            resourceQuota.creationTimestamp
                                                        ).toLocaleString()}
                                                    </div>
                                                </div>
                                            ) : (
                                                <NoDataDisplay
                                                    message="Resource quota data not available"
                                                    icon={
                                                        <Scale className="h-5 w-5 text-muted-foreground" />
                                                    }
                                                />
                                            )}
                                        </CardContent>
                                    </Card>
                                </>
                            )}
                        </TabsContent>

                        <TabsContent value="pods" className="space-y-6">
                            {isRefreshingPods ? (
                                <LoadingIndicator message="Refreshing pod information..." />
                            ) : (
                                <Card>
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-base font-medium flex items-center gap-2">
                                            <Cpu className="h-4 w-4 text-blue-600" />
                                            Running Pods
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="pt-4">
                                        {isLoadingPods ? (
                                            <div className="space-y-3">
                                                <Skeleton className="h-16 w-full" />
                                                <Skeleton className="h-16 w-full" />
                                            </div>
                                        ) : isPodsError ? (
                                            <ErrorDisplay
                                                error={podsError}
                                                onRetry={refreshPodsTab}
                                                title="Error Loading Pods"
                                            />
                                        ) : pods && pods.length > 0 ? (
                                            <div className="space-y-3">
                                                {pods.map((pod, index) => (
                                                    <div
                                                        key={index}
                                                        className={`p-3 border rounded-md hover:bg-muted/50 transition-colors cursor-pointer ${
                                                            selectedPod ===
                                                            `${pod.name} - ${pod.status}`
                                                                ? 'bg-muted border-primary'
                                                                : ''
                                                        }`}
                                                        onClick={() =>
                                                            handlePodChange(
                                                                `${pod.name} - ${pod.status}`
                                                            )
                                                        }
                                                    >
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-2">
                                                                {pod.name.includes(
                                                                    'database'
                                                                ) ? (
                                                                    <Database className="h-4 w-4 text-blue-600" />
                                                                ) : (
                                                                    <Code className="h-4 w-4 text-purple-600" />
                                                                )}
                                                                <span className="font-medium font-mono text-sm">
                                                                    {pod.name}
                                                                </span>
                                                            </div>
                                                            <Badge
                                                                variant={
                                                                    pod.status ===
                                                                    'Running'
                                                                        ? 'default'
                                                                        : 'secondary'
                                                                }
                                                            >
                                                                {pod.status}
                                                            </Badge>
                                                        </div>
                                                        <div className="mt-2 text-xs text-muted-foreground">
                                                            Click to view logs
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <NoDataDisplay
                                                message="No pods are currently running"
                                                icon={
                                                    <Cpu className="h-5 w-5 text-muted-foreground" />
                                                }
                                            />
                                        )}
                                    </CardContent>
                                </Card>
                            )}
                        </TabsContent>

                        <TabsContent value="logs" className="space-y-6">
                            {isRefreshingLogs ? (
                                <LoadingIndicator message="Refreshing pod logs..." />
                            ) : (
                                <>
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <div className="flex justify-between items-center">
                                                <CardTitle className="text-base font-medium flex items-center gap-2">
                                                    <FileText className="h-4 w-4 text-blue-600" />
                                                    Pod Logs
                                                </CardTitle>
                                                <div className="flex items-center gap-2">
                                                    {pods &&
                                                        pods.length > 0 && (
                                                            <Select
                                                                value={
                                                                    selectedPod
                                                                }
                                                                onValueChange={
                                                                    handlePodChange
                                                                }
                                                            >
                                                                <SelectTrigger className="w-[200px]">
                                                                    <SelectValue placeholder="Select a pod" />
                                                                </SelectTrigger>
                                                                <SelectContent>
                                                                    {pods.map(
                                                                        (
                                                                            pod,
                                                                            index
                                                                        ) => (
                                                                            <SelectItem
                                                                                key={
                                                                                    index
                                                                                }
                                                                                value={`${pod.name} - ${pod.status}`}
                                                                            >
                                                                                {
                                                                                    pod.name
                                                                                }{' '}
                                                                                -{' '}
                                                                                {
                                                                                    pod.status
                                                                                }
                                                                            </SelectItem>
                                                                        )
                                                                    )}
                                                                </SelectContent>
                                                            </Select>
                                                        )}
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={refreshLogsTab}
                                                        disabled={
                                                            isLoadingPodLogs ||
                                                            !selectedPodName
                                                        }
                                                    >
                                                        <RefreshCw
                                                            className={`h-4 w-4 mr-1 ${
                                                                isLoadingPodLogs
                                                                    ? 'animate-spin'
                                                                    : ''
                                                            }`}
                                                        />
                                                        Refresh
                                                    </Button>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-4">
                                            {isLoadingPodLogs ? (
                                                <div className="flex items-center justify-center py-8">
                                                    <RefreshCw className="h-8 w-8 animate-spin text-blue-500" />
                                                    <span className="ml-2 text-muted-foreground">
                                                        Loading logs...
                                                    </span>
                                                </div>
                                            ) : isPodLogsError ? (
                                                <ErrorDisplay
                                                    error={podLogsError}
                                                    onRetry={refreshLogsTab}
                                                    title="Error Loading Pod Logs"
                                                    showRetry={
                                                        !!selectedPodName
                                                    }
                                                />
                                            ) : podLogs ? (
                                                <div>
                                                    <div className="bg-black text-white p-4 rounded-md font-mono text-sm h-80 overflow-auto whitespace-pre-wrap">
                                                        {podLogs.logs}
                                                    </div>
                                                    <div className="mt-2 text-xs text-muted-foreground">
                                                        Retrieved at:{' '}
                                                        {new Date(
                                                            podLogs.retrievedAt
                                                        ).toLocaleString()}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="text-center py-4 text-muted-foreground">
                                                    {selectedPod
                                                        ? 'No logs available for the selected pod'
                                                        : 'Select a pod to view logs'}
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-base font-medium flex items-center gap-2">
                                                <Clock className="h-4 w-4 text-blue-600" />
                                                Node Timeline
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent className="pt-4">
                                            <div className="space-y-3">
                                                <div className="flex items-start gap-3 p-3 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 rounded-r-md">
                                                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                                                    <div>
                                                        <p className="font-medium">
                                                            Node Created
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            Node was
                                                            successfully created
                                                        </p>
                                                        <p className="text-xs text-muted-foreground mt-1">
                                                            {new Date(
                                                                selectedNode.createdAt
                                                            ).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3 p-3 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded-r-md">
                                                    <Activity className="h-5 w-5 text-blue-600 mt-0.5" />
                                                    <div>
                                                        <p className="font-medium">
                                                            Node Updated
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            Node configuration
                                                            was last updated
                                                        </p>
                                                        <p className="text-xs text-muted-foreground mt-1">
                                                            {new Date(
                                                                selectedNode.updatedAt
                                                            ).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-start gap-3 p-3 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 rounded-r-md">
                                                    <Clock className="h-5 w-5 text-yellow-600 mt-0.5" />
                                                    <div>
                                                        <p className="font-medium">
                                                            Node Expiration
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            Node will expire on
                                                            this date
                                                        </p>
                                                        <p className="text-xs text-muted-foreground mt-1">
                                                            {new Date(
                                                                selectedNode.outdateAt
                                                            ).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </>
                            )}
                        </TabsContent>
                    </Tabs>
                </>
            ) : (
                <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Node Not Found</AlertTitle>
                    <AlertDescription>
                        No node was found with ID "{data.demoNodeId}". The demo
                        node may have been deleted or is not accessible.
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
};
