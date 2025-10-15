import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CuboidIcon, Server, AlertCircle, CheckCircle2 } from 'lucide-react';

import { Skeleton } from '@/components/ui/skeleton';
import { useState } from 'react';
import { PodSchemaType } from '@/validation/nodetierSchema';

interface NodePodsProps {
    pods: PodSchemaType[];
    selectedPod: PodSchemaType | null;
    onSelectPod: (pod: PodSchemaType) => void;
    podLogs: string;
    isLoadingPods: boolean;
    isLoadingPodLogs: boolean;
}

export function NodePods({
    pods,
    selectedPod,
    onSelectPod,
    podLogs,
    isLoadingPods,
    isLoadingPodLogs,
}: NodePodsProps) {
    const [activeTab, setActiveTab] = useState('overview');

    if (isLoadingPods) {
        return (
            <div className="space-y-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Pods</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <Skeleton className="h-8 w-full" />
                            <Skeleton className="h-8 w-full" />
                            <Skeleton className="h-8 w-full" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (pods.length === 0) {
        return (
            <Card className="flex flex-col items-center justify-center p-6 h-[300px]">
                <Server className="h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-xl font-medium mb-2">No pods found</h3>
                <p className="text-gray-500 text-center max-w-md">
                    There are no pods running for this node. Deploy an API to
                    create pods.
                </p>
            </Card>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center">
                            <CuboidIcon className="h-5 w-5 mr-2 text-gray-500" />
                            Pods
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            {pods.map((pod) => (
                                <Button
                                    key={pod.name}
                                    variant={
                                        selectedPod?.name === pod.name
                                            ? 'default'
                                            : 'outline'
                                    }
                                    className="w-full justify-start text-left h-auto py-3"
                                    onClick={() => onSelectPod(pod)}
                                >
                                    <div className="flex items-start gap-2">
                                        <div className="mt-0.5">
                                            {pod.status.toLowerCase() ===
                                            'running' ? (
                                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                                            ) : (
                                                <AlertCircle className="h-4 w-4 text-amber-500" />
                                            )}
                                        </div>
                                        <div>
                                            <div className="font-medium truncate max-w-[180px]">
                                                {pod.name}
                                            </div>
                                            <div className="text-xs text-gray-500 mt-1">
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        pod.status.toLowerCase() ===
                                                        'running'
                                                            ? 'bg-green-50 text-green-700 border-green-200'
                                                            : 'bg-amber-50 text-amber-700 border-amber-200'
                                                    }
                                                >
                                                    {pod.status}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </Button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="md:col-span-2">
                {selectedPod ? (
                    <Card>
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-center">
                                <CardTitle className="text-lg">
                                    {selectedPod.name}
                                </CardTitle>
                                <Badge
                                    variant="outline"
                                    className={
                                        selectedPod.status.toLowerCase() ===
                                        'running'
                                            ? 'bg-green-50 text-green-700 border-green-200'
                                            : 'bg-amber-50 text-amber-700 border-amber-200'
                                    }
                                >
                                    {selectedPod.status}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Tabs
                                value={activeTab}
                                onValueChange={setActiveTab}
                                className="mt-2"
                            >
                                <TabsList className="mb-4">
                                    <TabsTrigger value="overview">
                                        Overview
                                    </TabsTrigger>
                                    <TabsTrigger value="logs">Logs</TabsTrigger>
                                </TabsList>

                                <TabsContent value="overview">
                                    <div className="space-y-4">
                                        <div>
                                            <h3 className="text-sm font-medium mb-2">
                                                Pod Details
                                            </h3>
                                            <div className="grid grid-cols-2 gap-4 text-sm">
                                                <div>
                                                    <p className="text-gray-500">
                                                        Name
                                                    </p>
                                                    <p className="font-medium">
                                                        {selectedPod.name}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500">
                                                        Status
                                                    </p>
                                                    <p className="font-medium">
                                                        {selectedPod.status}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500">
                                                        Created
                                                    </p>
                                                    <p className="font-medium">
                                                        Recently
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-gray-500">
                                                        Restarts
                                                    </p>
                                                    <p className="font-medium">
                                                        0
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-medium mb-2">
                                                Containers
                                            </h3>
                                            <div className="rounded-md border overflow-hidden">
                                                <div className="bg-gray-50 p-3 border-b">
                                                    <div className="flex items-center">
                                                        <CuboidIcon className="h-4 w-4 mr-2 text-gray-500" />
                                                        <span className="font-medium">
                                                            {
                                                                selectedPod.name.split(
                                                                    '-'
                                                                )[0]
                                                            }
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="p-3">
                                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                                        <div>
                                                            <p className="text-gray-500">
                                                                Status
                                                            </p>
                                                            <p className="font-medium">
                                                                {
                                                                    selectedPod.status
                                                                }
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <p className="text-gray-500">
                                                                Image
                                                            </p>
                                                            <p className="font-medium truncate">
                                                                app-image:latest
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>

                                <TabsContent value="logs">
                                    {isLoadingPodLogs ? (
                                        <div className="space-y-2">
                                            <Skeleton className="h-6 w-full" />
                                            <Skeleton className="h-6 w-3/4" />
                                            <Skeleton className="h-6 w-5/6" />
                                            <Skeleton className="h-6 w-2/3" />
                                        </div>
                                    ) : (
                                        <ScrollArea className="h-[400px] w-full rounded-md border p-4">
                                            <pre className="text-xs font-mono whitespace-pre-wrap">
                                                {podLogs || 'No logs available'}
                                            </pre>
                                        </ScrollArea>
                                    )}
                                </TabsContent>
                            </Tabs>
                        </CardContent>
                    </Card>
                ) : (
                    <Card className="flex flex-col items-center justify-center p-6 h-[300px]">
                        <CuboidIcon className="h-12 w-12 text-gray-400 mb-4" />
                        <h3 className="text-xl font-medium mb-2">
                            Select a pod
                        </h3>
                        <p className="text-gray-500 text-center max-w-md">
                            Choose a pod from the list to view details and logs
                        </p>
                    </Card>
                )}
            </div>
        </div>
    );
}
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { CuboidIcon, Server, AlertCircle, CheckCircle2 } from 'lucide-react';
// import { Skeleton } from '@/components/ui/skeleton';
// import { useState } from 'react';
// import { PodSchemaType } from '@/validation/nodetierSchema';
// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue,
// } from '@/components/ui/select';

// interface NodePodsProps {
//     pods: PodSchemaType[];
//     selectedPod: PodSchemaType | null;
//     onSelectPod: (pod: PodSchemaType) => void;
//     podLogs: string;
//     isLoadingPods: boolean;
//     isLoadingPodLogs: boolean;
//     apiConfigs: { id: string; apiId: string }[];
//     selectedApiId: string | null;
//     onSelectApi: (apiId: string) => void;
// }

// export function NodePods({
//     pods,
//     selectedPod,
//     onSelectPod,
//     podLogs,
//     isLoadingPods,
//     isLoadingPodLogs,
//     apiConfigs,
//     selectedApiId,
//     onSelectApi,
// }: NodePodsProps) {
//     const [activeTab, setActiveTab] = useState('overview');
//     console.log('apiconfigs', apiConfigs);

//     if (isLoadingPods) {
//         return (
//             <div className="space-y-4">
//                 <Card>
//                     <CardHeader>
//                         <CardTitle>Pods</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="space-y-2">
//                             <Skeleton className="h-8 w-full" />
//                             <Skeleton className="h-8 w-full" />
//                             <Skeleton className="h-8 w-full" />
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         );
//     }

//     return (
//         <div className="space-y-4">
//             {apiConfigs.length > 0 && (
//                 <Card className="mb-4">
//                     <CardContent className="pt-6">
//                         <div className="flex items-center space-x-4">
//                             <div className="font-medium">Select API:</div>
//                             <Select
//                                 value={selectedApiId || ''}
//                                 onValueChange={(value) => onSelectApi(value)}
//                             >
//                                 <SelectTrigger className="w-[350px]">
//                                     <SelectValue placeholder="Select an API" />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                     {apiConfigs.map((api) => (
//                                         <SelectItem key={api.id} value={api.id}>
//                                             {api.apiId} (ID: {api.id})
//                                         </SelectItem>
//                                     ))}
//                                 </SelectContent>
//                             </Select>
//                         </div>
//                     </CardContent>
//                 </Card>
//             )}

//             {pods.length === 0 ? (
//                 <Card className="flex flex-col items-center justify-center p-6 h-[300px]">
//                     <Server className="h-12 w-12 text-gray-400 mb-4" />
//                     <h3 className="text-xl font-medium mb-2">No pods found</h3>
//                     <p className="text-gray-500 text-center max-w-md">
//                         {!selectedApiId
//                             ? 'Please select an API to view its pods.'
//                             : 'There are no pods running for this API. Deploy an API to create pods.'}
//                     </p>
//                 </Card>
//             ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     <div className="md:col-span-1">
//                         <Card>
//                             <CardHeader>
//                                 <CardTitle className="text-lg flex items-center">
//                                     <CuboidIcon className="h-5 w-5 mr-2 text-gray-500" />
//                                     Pods
//                                 </CardTitle>
//                             </CardHeader>
//                             <CardContent>
//                                 <div className="space-y-2">
//                                     {pods.map((pod) => (
//                                         <Button
//                                             key={pod.name}
//                                             variant={
//                                                 selectedPod?.name === pod.name
//                                                     ? 'default'
//                                                     : 'outline'
//                                             }
//                                             className="w-full justify-start text-left h-auto py-3"
//                                             onClick={() => onSelectPod(pod)}
//                                         >
//                                             <div className="flex items-start gap-2">
//                                                 <div className="mt-0.5">
//                                                     {pod.status.toLowerCase() ===
//                                                     'running' ? (
//                                                         <CheckCircle2 className="h-4 w-4 text-green-500" />
//                                                     ) : (
//                                                         <AlertCircle className="h-4 w-4 text-amber-500" />
//                                                     )}
//                                                 </div>
//                                                 <div>
//                                                     <div className="font-medium truncate max-w-[180px]">
//                                                         {pod.name}
//                                                     </div>
//                                                     <div className="text-xs text-gray-500 mt-1">
//                                                         <Badge
//                                                             variant="outline"
//                                                             className={
//                                                                 pod.status.toLowerCase() ===
//                                                                 'running'
//                                                                     ? 'bg-green-50 text-green-700 border-green-200'
//                                                                     : 'bg-amber-50 text-amber-700 border-amber-200'
//                                                             }
//                                                         >
//                                                             {pod.status}
//                                                         </Badge>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </Button>
//                                     ))}
//                                 </div>
//                             </CardContent>
//                         </Card>
//                     </div>

//                     <div className="md:col-span-2">
//                         {selectedPod ? (
//                             <Card>
//                                 <CardHeader className="pb-2">
//                                     <div className="flex justify-between items-center">
//                                         <CardTitle className="text-lg">
//                                             {selectedPod.name}
//                                         </CardTitle>
//                                         <Badge
//                                             variant="outline"
//                                             className={
//                                                 selectedPod.status.toLowerCase() ===
//                                                 'running'
//                                                     ? 'bg-green-50 text-green-700 border-green-200'
//                                                     : 'bg-amber-50 text-amber-700 border-amber-200'
//                                             }
//                                         >
//                                             {selectedPod.status}
//                                         </Badge>
//                                     </div>
//                                 </CardHeader>
//                                 <CardContent>
//                                     <Tabs
//                                         value={activeTab}
//                                         onValueChange={setActiveTab}
//                                         className="mt-2"
//                                     >
//                                         <TabsList className="mb-4">
//                                             <TabsTrigger value="overview">
//                                                 Overview
//                                             </TabsTrigger>
//                                             <TabsTrigger value="logs">
//                                                 Logs
//                                             </TabsTrigger>
//                                         </TabsList>

//                                         <TabsContent value="overview">
//                                             <div className="space-y-4">
//                                                 <div>
//                                                     <h3 className="text-sm font-medium mb-2">
//                                                         Pod Details
//                                                     </h3>
//                                                     <div className="grid grid-cols-2 gap-4 text-sm">
//                                                         <div>
//                                                             <p className="text-gray-500">
//                                                                 Name
//                                                             </p>
//                                                             <p className="font-medium">
//                                                                 {
//                                                                     selectedPod.name
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                         <div>
//                                                             <p className="text-gray-500">
//                                                                 Status
//                                                             </p>
//                                                             <p className="font-medium">
//                                                                 {
//                                                                     selectedPod.status
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                         <div>
//                                                             <p className="text-gray-500">
//                                                                 Created
//                                                             </p>
//                                                             <p className="font-medium">
//                                                                 Recently
//                                                             </p>
//                                                         </div>
//                                                         <div>
//                                                             <p className="text-gray-500">
//                                                                 Restarts
//                                                             </p>
//                                                             <p className="font-medium">
//                                                                 0
//                                                             </p>
//                                                         </div>
//                                                     </div>
//                                                 </div>

//                                                 <div>
//                                                     <h3 className="text-sm font-medium mb-2">
//                                                         Containers
//                                                     </h3>
//                                                     <div className="rounded-md border overflow-hidden">
//                                                         <div className="bg-gray-50 p-3 border-b">
//                                                             <div className="flex items-center">
//                                                                 <CuboidIcon className="h-4 w-4 mr-2 text-gray-500" />
//                                                                 <span className="font-medium">
//                                                                     {
//                                                                         selectedPod.name.split(
//                                                                             '-'
//                                                                         )[0]
//                                                                     }
//                                                                 </span>
//                                                             </div>
//                                                         </div>
//                                                         <div className="p-3">
//                                                             <div className="grid grid-cols-2 gap-4 text-sm">
//                                                                 <div>
//                                                                     <p className="text-gray-500">
//                                                                         Status
//                                                                     </p>
//                                                                     <p className="font-medium">
//                                                                         {
//                                                                             selectedPod.status
//                                                                         }
//                                                                     </p>
//                                                                 </div>
//                                                                 <div>
//                                                                     <p className="text-gray-500">
//                                                                         Image
//                                                                     </p>
//                                                                     <p className="font-medium truncate">
//                                                                         app-image:latest
//                                                                     </p>
//                                                                 </div>
//                                                             </div>
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </TabsContent>

//                                         <TabsContent value="logs">
//                                             {isLoadingPodLogs ? (
//                                                 <div className="space-y-2">
//                                                     <Skeleton className="h-6 w-full" />
//                                                     <Skeleton className="h-6 w-3/4" />
//                                                     <Skeleton className="h-6 w-5/6" />
//                                                     <Skeleton className="h-6 w-2/3" />
//                                                 </div>
//                                             ) : (
//                                                 <ScrollArea className="h-[400px] w-full rounded-md border p-4">
//                                                     <pre className="text-xs font-mono whitespace-pre-wrap">
//                                                         {podLogs ||
//                                                             'No logs available'}
//                                                     </pre>
//                                                 </ScrollArea>
//                                             )}
//                                         </TabsContent>
//                                     </Tabs>
//                                 </CardContent>
//                             </Card>
//                         ) : (
//                             <Card className="flex flex-col items-center justify-center p-6 h-[300px]">
//                                 <CuboidIcon className="h-12 w-12 text-gray-400 mb-4" />
//                                 <h3 className="text-xl font-medium mb-2">
//                                     Select a pod
//                                 </h3>
//                                 <p className="text-gray-500 text-center max-w-md">
//                                     Choose a pod from the list to view details
//                                     and logs
//                                 </p>
//                             </Card>
//                         )}
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }
// 'use client';

// import { useState } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue,
// } from '@/components/ui/select';
// import { Skeleton } from '@/components/ui/skeleton';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { RefreshCw, Server, AlertCircle } from 'lucide-react';
// import type { PodSchemaType } from '@/validation/nodetierSchema';
// import type { NodeSchemaType } from '@/validation/nodetierSchema';

// interface ApiConfigItem {
//     id: string;
//     apiId: string;
//     subdomain: string[];
//     apiKey: string;
//     replicaNumber: string;
//     resourceLabels: string[];
// }

// interface NodePodsProps {
//     node: NodeSchemaType;
//     pods: PodSchemaType[];
//     selectedPod: PodSchemaType | null;
//     onSelectPod: (pod: PodSchemaType) => void;
//     podLogs: string;
//     isLoadingPods: boolean;
//     isLoadingPodLogs: boolean;
//     onSelectApi?: (apiConfig: ApiConfigItem) => void;
//     selectedApiConfig?: ApiConfigItem | null;
// }

// export function NodePods({
//     node,
//     pods,
//     selectedPod,
//     onSelectPod,
//     podLogs,
//     isLoadingPods,
//     isLoadingPodLogs,
//     onSelectApi,
//     selectedApiConfig,
// }: NodePodsProps) {
//     const [activeTab, setActiveTab] = useState('pods');
//     console.log('node', node);

//     // Check if the node has APIs
//     const hasApis = node?.apiConfig && node.apiConfig.length > 0;

//     return (
//         <div className="space-y-6">
//             {/* API Selector */}
//             {hasApis && node.apiConfig.length > 1 && (
//                 <Card>
//                     <CardHeader>
//                         <CardTitle className="text-lg">Select API</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                         <Select
//                             value={
//                                 selectedApiConfig?.id || node.apiConfig[0].id
//                             }
//                             onValueChange={(value) => {
//                                 const selected = node.apiConfig.find(
//                                     (api) => api.id === value
//                                 );
//                                 if (selected && onSelectApi) {
//                                     onSelectApi(selected);
//                                 }
//                             }}
//                             disabled={isLoadingPods}
//                         >
//                             <SelectTrigger className="w-full">
//                                 <SelectValue placeholder="Select an API" />
//                             </SelectTrigger>
//                             <SelectContent>
//                                 {node.apiConfig.map((api, index) => (
//                                     <SelectItem key={api.id} value={api.id}>
//                                         {api.subdomain &&
//                                         api.subdomain.length > 0
//                                             ? api.subdomain[0].split('.')[0]
//                                             : `API ${index + 1}`}{' '}
//                                         (ID: {api.apiId.substring(0, 8)}...)
//                                     </SelectItem>
//                                 ))}
//                             </SelectContent>
//                         </Select>
//                         <div className="mt-4 text-sm text-muted-foreground">
//                             <p>
//                                 Selected API:{' '}
//                                 <span className="font-medium">
//                                     {selectedApiConfig
//                                         ? selectedApiConfig.subdomain &&
//                                           selectedApiConfig.subdomain.length > 0
//                                             ? selectedApiConfig.subdomain[0]
//                                             : selectedApiConfig.apiId
//                                         : node.apiConfig[0].subdomain &&
//                                           node.apiConfig[0].subdomain.length > 0
//                                         ? node.apiConfig[0].subdomain[0]
//                                         : node.apiConfig[0].apiId}
//                                 </span>
//                             </p>
//                         </div>
//                     </CardContent>
//                 </Card>
//             )}

//             {/* Pods and Logs */}
//             <Card>
//                 <CardHeader className="pb-3">
//                     <Tabs
//                         value={activeTab}
//                         onValueChange={setActiveTab}
//                         className="w-full"
//                     >
//                         <div className="flex items-center justify-between">
//                             <TabsList>
//                                 <TabsTrigger value="pods">Pods</TabsTrigger>
//                                 <TabsTrigger
//                                     value="logs"
//                                     disabled={!selectedPod}
//                                 >
//                                     Logs
//                                 </TabsTrigger>
//                             </TabsList>
//                             {activeTab === 'pods' && (
//                                 <div className="text-sm text-muted-foreground">
//                                     {pods.length}{' '}
//                                     {pods.length === 1 ? 'pod' : 'pods'} found
//                                 </div>
//                             )}
//                         </div>
//                     </Tabs>
//                 </CardHeader>
//                 <CardContent>
//                     <TabsContent value="pods" className="mt-0">
//                         {isLoadingPods ? (
//                             <div className="space-y-2">
//                                 {Array(3)
//                                     .fill(0)
//                                     .map((_, i) => (
//                                         <Skeleton
//                                             key={i}
//                                             className="h-12 w-full"
//                                         />
//                                     ))}
//                             </div>
//                         ) : pods.length === 0 ? (
//                             <div className="flex flex-col items-center justify-center py-8 text-center">
//                                 <Server className="h-12 w-12 text-gray-300 mb-4" />
//                                 <h3 className="text-lg font-medium mb-2">
//                                     No Pods Found
//                                 </h3>
//                                 <p className="text-gray-500 mb-4">
//                                     {hasApis
//                                         ? 'No pods are currently running for this API.'
//                                         : "This node doesn't have any APIs deployed yet."}
//                                 </p>
//                                 {hasApis && (
//                                     <Button
//                                         variant="outline"
//                                         size="sm"
//                                         className="mt-2"
//                                     >
//                                         <RefreshCw className="h-4 w-4 mr-2" />
//                                         Refresh Pods
//                                     </Button>
//                                 )}
//                             </div>
//                         ) : (
//                             <div className="space-y-2">
//                                 {pods.map((pod) => (
//                                     <div
//                                         key={pod.name}
//                                         className={`p-3 rounded-md border cursor-pointer transition-colors ${
//                                             selectedPod?.name === pod.name
//                                                 ? 'border-primary bg-primary/5'
//                                                 : 'hover:border-primary/50 hover:bg-gray-50'
//                                         }`}
//                                         onClick={() => onSelectPod(pod)}
//                                     >
//                                         <div className="flex items-center justify-between">
//                                             <div className="flex items-center">
//                                                 <div
//                                                     className={`h-2 w-2 rounded-full mr-2 ${
//                                                         pod.status?.toLowerCase() ===
//                                                         'running'
//                                                             ? 'bg-green-500'
//                                                             : pod.status?.toLowerCase() ===
//                                                               'pending'
//                                                             ? 'bg-amber-500'
//                                                             : 'bg-red-500'
//                                                     }`}
//                                                 />
//                                                 <span className="font-medium">
//                                                     {pod.name}
//                                                 </span>
//                                             </div>
//                                             <span
//                                                 className={`text-xs px-2 py-1 rounded-full ${
//                                                     pod.status?.toLowerCase() ===
//                                                     'running'
//                                                         ? 'bg-green-100 text-green-800'
//                                                         : pod.status?.toLowerCase() ===
//                                                           'pending'
//                                                         ? 'bg-amber-100 text-amber-800'
//                                                         : 'bg-red-100 text-red-800'
//                                                 }`}
//                                             >
//                                                 {pod.status || 'Unknown'}
//                                             </span>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         )}
//                     </TabsContent>

//                     <TabsContent value="logs" className="mt-0">
//                         {isLoadingPodLogs ? (
//                             <div className="flex justify-center py-8">
//                                 <RefreshCw className="h-8 w-8 animate-spin text-primary" />
//                             </div>
//                         ) : !podLogs ? (
//                             <div className="flex flex-col items-center justify-center py-8 text-center">
//                                 <AlertCircle className="h-12 w-12 text-gray-300 mb-4" />
//                                 <h3 className="text-lg font-medium mb-2">
//                                     No Logs Available
//                                 </h3>
//                                 <p className="text-gray-500">
//                                     No logs are available for this pod.
//                                 </p>
//                             </div>
//                         ) : (
//                             <ScrollArea className="h-[400px] w-full rounded-md border p-4">
//                                 <pre className="text-xs font-mono whitespace-pre-wrap break-words">
//                                     {podLogs}
//                                 </pre>
//                             </ScrollArea>
//                         )}
//                     </TabsContent>
//                 </CardContent>
//             </Card>
//         </div>
//     );
// }
// 'use client';

// import { useState } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { CuboidIcon, Server, AlertCircle, CheckCircle2 } from 'lucide-react';
// import { Skeleton } from '@/components/ui/skeleton';
// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue,
// } from '@/components/ui/select';
// import type { PodSchemaType, ApiConfigType } from '@/validation/nodetierSchema';

// interface NodePodsProps {
//     pods: PodSchemaType[];
//     selectedPod: PodSchemaType | null;
//     onSelectPod: (pod: PodSchemaType) => void;
//     podLogs: string;
//     isLoadingPods: boolean;
//     isLoadingPodLogs: boolean;
//     apiConfigs: ApiConfigType[];
//     selectedApiId: string | null;
//     onSelectApi: (apiId: string) => void;
// }

// export function NodePods({
//     pods,
//     selectedPod,
//     onSelectPod,
//     podLogs,
//     isLoadingPods,
//     isLoadingPodLogs,
//     apiConfigs,
//     selectedApiId,
//     onSelectApi,
// }: NodePodsProps) {
//     const [activeTab, setActiveTab] = useState('overview');

//     // Tìm API được chọn để hiển thị thông tin chi tiết
//     const selectedApiConfig =
//         apiConfigs.find((api) => api.id === selectedApiId) || null;
//     // console.log(apiConfigs);

//     if (isLoadingPods) {
//         return (
//             <div className="space-y-4">
//                 <Card>
//                     <CardHeader>
//                         <CardTitle>Pods</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="space-y-2">
//                             <Skeleton className="h-8 w-full" />
//                             <Skeleton className="h-8 w-full" />
//                             <Skeleton className="h-8 w-full" />
//                         </div>
//                     </CardContent>
//                 </Card>
//             </div>
//         );
//     }

//     return (
//         <div className="space-y-4">
//             {apiConfigs.length > 0 && (
//                 <Card className="mb-4">
//                     <CardHeader>
//                         <CardTitle className="text-lg">Select API</CardTitle>
//                     </CardHeader>
//                     <CardContent>
//                         <div className="flex items-center space-x-4">
//                             <div className="font-medium">Select API:</div>
//                             <Select
//                                 value={
//                                     selectedApiId || (apiConfigs[0]?.id ?? '')
//                                 }
//                                 onValueChange={onSelectApi}
//                                 disabled={isLoadingPods}
//                             >
//                                 <SelectTrigger className="w-[350px]">
//                                     <SelectValue placeholder="Select an API" />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                     {apiConfigs.map((api, index) => (
//                                         <SelectItem key={api.id} value={api.id}>
//                                             {api.subdomain &&
//                                             api.subdomain.length > 0
//                                                 ? api.subdomain[0].split('.')[0]
//                                                 : `API ${index + 1}`}{' '}
//                                             (ID: {api.id.substring(0, 8)}...)
//                                         </SelectItem>
//                                     ))}
//                                 </SelectContent>
//                             </Select>
//                         </div>
//                         {selectedApiConfig && (
//                             <div className="mt-4 text-sm text-muted-foreground">
//                                 <p>
//                                     Selected API:{' '}
//                                     <span className="font-medium">
//                                         {selectedApiConfig.subdomain &&
//                                             selectedApiConfig.subdomain}
//                                         {/* // ? selectedApiConfig.subdomain[0]
//                                             //  selectedApiConfig.id} */}
//                                     </span>
//                                 </p>
//                             </div>
//                         )}
//                     </CardContent>
//                 </Card>
//             )}

//             {pods.length === 0 ? (
//                 <Card className="flex flex-col items-center justify-center p-6 h-[300px]">
//                     <Server className="h-12 w-12 text-gray-400 mb-4" />
//                     <h3 className="text-xl font-medium mb-2">No pods found</h3>
//                     <p className="text-gray-500 text-center max-w-md">
//                         {!selectedApiId
//                             ? 'Please select an API to view its pods.'
//                             : 'There are no pods running for this API. Deploy an API to create pods.'}
//                     </p>
//                 </Card>
//             ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     <div className="md:col-span-1">
//                         <Card>
//                             <CardHeader>
//                                 <CardTitle className="text-lg flex items-center">
//                                     <CuboidIcon className="h-5 w-5 mr-2 text-gray-500" />
//                                     Pods
//                                 </CardTitle>
//                             </CardHeader>
//                             <CardContent>
//                                 <div className="space-y-2">
//                                     {pods.map((pod) => (
//                                         <Button
//                                             key={pod.name}
//                                             variant={
//                                                 selectedPod?.name === pod.name
//                                                     ? 'default'
//                                                     : 'outline'
//                                             }
//                                             className="w-full justify-start text-left h-auto py-3"
//                                             onClick={() => onSelectPod(pod)}
//                                         >
//                                             <div className="flex items-start gap-2">
//                                                 <div className="mt-0.5">
//                                                     {pod.status.toLowerCase() ===
//                                                     'running' ? (
//                                                         <CheckCircle2 className="h-4 w-4 text-green-500" />
//                                                     ) : (
//                                                         <AlertCircle className="h-4 w-4 text-amber-500" />
//                                                     )}
//                                                 </div>
//                                                 <div>
//                                                     <div className="font-medium truncate max-w-[180px]">
//                                                         {pod.name}
//                                                     </div>
//                                                     <div className="text-xs text-gray-500 mt-1">
//                                                         <Badge
//                                                             variant="outline"
//                                                             className={
//                                                                 pod.status.toLowerCase() ===
//                                                                 'running'
//                                                                     ? 'bg-green-50 text-green-700 border-green-200'
//                                                                     : 'bg-amber-50 text-amber-700 border-amber-200'
//                                                             }
//                                                         >
//                                                             {pod.status}
//                                                         </Badge>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </Button>
//                                     ))}
//                                 </div>
//                             </CardContent>
//                         </Card>
//                     </div>

//                     <div className="md:col-span-2">
//                         {selectedPod ? (
//                             <Card>
//                                 <CardHeader className="pb-2">
//                                     <div className="flex justify-between items-center">
//                                         <CardTitle className="text-lg">
//                                             {selectedPod.name}
//                                         </CardTitle>
//                                         <Badge
//                                             variant="outline"
//                                             className={
//                                                 selectedPod.status.toLowerCase() ===
//                                                 'running'
//                                                     ? 'bg-green-50 text-green-700 border-green-200'
//                                                     : 'bg-amber-50 text-amber-700 border-amber-200'
//                                             }
//                                         >
//                                             {selectedPod.status}
//                                         </Badge>
//                                     </div>
//                                 </CardHeader>
//                                 <CardContent>
//                                     <Tabs
//                                         value={activeTab}
//                                         onValueChange={setActiveTab}
//                                         className="mt-2"
//                                     >
//                                         <TabsList className="mb-4">
//                                             <TabsTrigger value="overview">
//                                                 Overview
//                                             </TabsTrigger>
//                                             <TabsTrigger value="logs">
//                                                 Logs
//                                             </TabsTrigger>
//                                         </TabsList>

//                                         <TabsContent value="overview">
//                                             <div className="space-y-4">
//                                                 <div>
//                                                     <h3 className="text-sm font-medium mb-2">
//                                                         Pod Details
//                                                     </h3>
//                                                     <div className="grid grid-cols-2 gap-4 text-sm">
//                                                         <div>
//                                                             <p className="text-gray-500">
//                                                                 Name
//                                                             </p>
//                                                             <p className="font-medium">
//                                                                 {
//                                                                     selectedPod.name
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                         <div>
//                                                             <p className="text-gray-500">
//                                                                 Status
//                                                             </p>
//                                                             <p className="font-medium">
//                                                                 {
//                                                                     selectedPod.status
//                                                                 }
//                                                             </p>
//                                                         </div>
//                                                         {/* <div>
//                                                             <p className="text-gray-500">
//                                                                 Created
//                                                             </p>
//                                                             <p className="font-medium">
//                                                                 Recently
//                                                             </p>
//                                                         </div>
//                                                         <div>
//                                                             <p className="text-gray-500">
//                                                                 Restarts
//                                                             </p>
//                                                             <p className="font-medium">
//                                                                 0
//                                                             </p>
//                                                         </div> */}
//                                                     </div>
//                                                 </div>
//                                                 <div>
//                                                     <h3 className="text-sm font-medium mb-2">
//                                                         Containers
//                                                     </h3>
//                                                     <div className="rounded-md border overflow-hidden">
//                                                         <div className="bg-gray-50 p-3 border-b">
//                                                             <div className="flex items-center">
//                                                                 <CuboidIcon className="h-4 w-4 mr-2 text-gray-500" />
//                                                                 <span className="font-medium">
//                                                                     {/* {
//                                                                         selectedPod.name.split(
//                                                                             '-'
//                                                                         )[0]
//                                                                     } */}
//                                                                     {
//                                                                         selectedPod.name
//                                                                     }
//                                                                 </span>
//                                                             </div>
//                                                         </div>
//                                                         <div className="p-3">
//                                                             <div className="grid grid-cols-2 gap-4 text-sm">
//                                                                 <div>
//                                                                     <p className="text-gray-500">
//                                                                         Status
//                                                                     </p>
//                                                                     <p className="font-medium">
//                                                                         {
//                                                                             selectedPod.status
//                                                                         }
//                                                                     </p>
//                                                                 </div>
//                                                                 <div>
//                                                                     <p className="text-gray-500">
//                                                                         Image
//                                                                     </p>
//                                                                     <p className="font-medium truncate">
//                                                                         app-image:latest
//                                                                     </p>
//                                                                 </div>
//                                                             </div>
//                                                         </div>
//                                                     </div>
//                                                 </div>
//                                             </div>
//                                         </TabsContent>

//                                         <TabsContent value="logs">
//                                             {isLoadingPodLogs ? (
//                                                 <div className="space-y-2">
//                                                     <Skeleton className="h-6 w-full" />
//                                                     <Skeleton className="h-6 w-3/4" />
//                                                     <Skeleton className="h-6 w-5/6" />
//                                                     <Skeleton className="h-6 w-2/3" />
//                                                 </div>
//                                             ) : (
//                                                 <ScrollArea className="h-[400px] w-full rounded-md border p-4">
//                                                     <pre className="text-xs font-mono whitespace-pre-wrap">
//                                                         {podLogs ||
//                                                             'No logs available'}
//                                                     </pre>
//                                                 </ScrollArea>
//                                             )}
//                                         </TabsContent>
//                                     </Tabs>
//                                 </CardContent>
//                             </Card>
//                         ) : (
//                             <Card className="flex flex-col items-center justify-center p-6 h-[300px]">
//                                 <CuboidIcon className="h-12 w-12 text-gray-400 mb-4" />
//                                 <h3 className="text-xl font-medium mb-2">
//                                     Select a pod
//                                 </h3>
//                                 <p className="text-gray-500 text-center max-w-md">
//                                     Choose a pod from the list to view details
//                                     and logs
//                                 </p>
//                             </Card>
//                         )}
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }
