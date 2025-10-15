// // import { useEffect } from 'react';

// // import { useState } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import {
// //     Dialog,
// //     DialogContent,
// //     DialogHeader,
// //     DialogTitle,
// //     DialogFooter,
// //     DialogDescription,
// // } from '@/components/ui/dialog';
// // import { ScrollArea } from '@/components/ui/scroll-area';
// // import { Button } from '@/components/ui/button';
// // import { Loader2, RefreshCw } from 'lucide-react';
// // import { cn } from '@/lib/utils';

// // import { NodeLoadingState } from './NodeLoadingState';
// // import { NodeErrorState } from './NodeErrorState';
// // import { NodeEmptyState } from './NodeEmptyState';
// // import { NodeGrid } from './NodeGrid';
// // import { NodeList } from './NodeList';
// // import { InstallationSuccess } from './InstallationSuccess';
// // import { InstallationError } from './InstallationError';

// // import { useToast } from '@/hooks/use-toast';
// // import { calculateExpiryDays, handleErrorApi } from '@/lib/utils';

// // import { apiConfig } from '@/services/apiConfig';
// // import { useAuth } from '@/hooks/use-auth';
// // import type {
// //     NodeSchemaType,
// //     NodeTierResType,
// // } from '@/validation/nodetierSchema';
// // import type { ApiSchemaType } from '@/validation/apiSchema';

// // interface NodeWithTier extends NodeSchemaType {
// //     tierInfo?: NodeTierResType['data'];
// //     expiresIn?: number;
// // }

// // interface InstallDialogProps {
// //     api: ApiSchemaType;
// //     open: boolean;
// //     onClose: () => void;
// // }

// // export const InstallDialog = ({ api, open, onClose }: InstallDialogProps) => {
// //     const { toast } = useToast();
// //     const navigate = useNavigate();
// //     const { state } = useAuth();
// //     const { isAuthenticated } = state;

// //     const [nodes, setNodes] = useState<NodeWithTier[]>([]);
// //     const [selectedNode, setSelectedNode] = useState<NodeWithTier | null>(null);
// //     const [installing, setInstalling] = useState(false);
// //     const [installationStatus, setInstallationStatus] = useState<
// //         'idle' | 'loading' | 'success' | 'error'
// //     >('idle');
// //     const [loadingNodes, setLoadingNodes] = useState(false);
// //     const [fetchNodesError, setFetchNodesError] = useState<string | null>(null);
// //     const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
// //     const [errorMessage, setErrorMessage] = useState<string>('');

// //     useEffect(() => {
// //         if (isAuthenticated && open) {
// //             fetchNodes();
// //         }
// //     }, [isAuthenticated, open]);

// //     const fetchNodeTier = async (nodeTierId: string) => {
// //         try {
// //             const response = await apiConfig.getNodeTierById(nodeTierId);
// //             if (!response.payload) throw new Error('Failed to fetch node tier');
// //             return response.payload.data;
// //         } catch (error) {
// //             handleErrorApi(error);
// //             return undefined;
// //         }
// //     };

// //     const fetchNodes = async () => {
// //         setLoadingNodes(true);
// //         setFetchNodesError(null);
// //         try {
// //             const response = await apiConfig.getMyNodes();
// //             if (!response.payload) throw new Error('Failed to fetch nodes');
// //             const nodesData = response.payload.data;
// //             const nodesWithTiers = await Promise.all(
// //                 nodesData.map(async (node) => {
// //                     const nodeWithTier: NodeWithTier = {
// //                         ...node,
// //                         expiresIn: node.outdateAt
// //                             ? calculateExpiryDays(node.outdateAt)
// //                             : undefined,
// //                     };
// //                     if (node.nodeTierId) {
// //                         nodeWithTier.tierInfo = await fetchNodeTier(
// //                             node.nodeTierId
// //                         );
// //                     }
// //                     return nodeWithTier;
// //                 })
// //             );

// //             setNodes(nodesWithTiers);
// //         } catch (err) {
// //             const errorMessage =
// //                 err instanceof Error ? err.message : 'Unknown error occurred';
// //             setFetchNodesError(errorMessage);
// //             handleErrorApi(err);
// //         } finally {
// //             setLoadingNodes(false);
// //         }
// //     };

// //     const handleInstall = async () => {
// //         if (!selectedNode) {
// //             toast({
// //                 title: 'Error',
// //                 description: 'Please select a node to install the API.',
// //                 variant: 'destructive',
// //             });
// //             return;
// //         }
// //         setInstalling(true);
// //         setInstallationStatus('loading');
// //         try {
// //             const payload = {
// //                 nodeId: selectedNode.id,
// //                 apiId: api.id,
// //             };
// //             const response = await apiConfig.deployApi(payload);
// //             if (!response.payload) throw new Error('Failed to deploy API');

// //             console.log('Install result:', response.payload);
// //             setInstallationStatus('success');
// //             toast({
// //                 title: 'Success',
// //                 description: `API ${api.name} installed successfully!`,
// //             });
// //         } catch (err) {
// //             console.error('Error installing API:', err);
// //             setInstallationStatus('error');
// //             setErrorMessage(
// //                 err instanceof Error
// //                     ? err.message
// //                     : 'Unknown error occurred during installation'
// //             );
// //             handleErrorApi(err);
// //         } finally {
// //             setInstalling(false);
// //         }
// //     };

// //     const resetState = () => {
// //         setSelectedNode(null);
// //         setInstallationStatus('idle');
// //         setInstalling(false);
// //         setErrorMessage('');
// //     };

// //     const handleViewNode = () => {
// //         if (selectedNode) {
// //             onClose();
// //             resetState();
// //             navigate(`/my-node`);
// //             // navigate(`/nodes/${selectedNode.id}?tab=apis`);
// //         }
// //     };

// //     const handleContactSupport = () => {
// //         window.open(
// //             'mailto:support@apihub.com?subject=API Installation Error',
// //             '_blank'
// //         );
// //     };

// //     return (
// //         <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
// //             <DialogContent className="sm:max-w-[700px] flex flex-col h-[650px]">
// //                 <DialogHeader className="shrink-0">
// //                     <DialogTitle>Install API to Node</DialogTitle>
// //                     <DialogDescription>
// //                         Select a node to install the {api.name} API
// //                     </DialogDescription>
// //                 </DialogHeader>
// //                 <div className="flex-1 overflow-hidden">
// //                     {installationStatus === 'success' ? (
// //                         <InstallationSuccess
// //                             api={api}
// //                             selectedNode={selectedNode}
// //                             onClose={() => {
// //                                 onClose();
// //                                 resetState();
// //                             }}
// //                             onViewNode={handleViewNode}
// //                         />
// //                     ) : installationStatus === 'error' ? (
// //                         <InstallationError
// //                             api={api}
// //                             errorMessage={errorMessage}
// //                             onRetry={() => setInstallationStatus('idle')}
// //                             onClose={() => {
// //                                 onClose();
// //                                 resetState();
// //                             }}
// //                             onContactSupport={handleContactSupport}
// //                         />
// //                     ) : (
// //                         <>
// //                             <div className="flex justify-between items-center mb-4 px-4">
// //                                 <div className="text-sm text-muted-foreground">
// //                                     {nodes.length}{' '}
// //                                     {nodes.length === 1 ? 'node' : 'nodes'}{' '}
// //                                     available
// //                                 </div>
// //                                 <div className="flex items-center space-x-2">
// //                                     <Button
// //                                         variant="outline"
// //                                         size="sm"
// //                                         onClick={fetchNodes}
// //                                         disabled={loadingNodes || installing}
// //                                     >
// //                                         <RefreshCw
// //                                             className={cn(
// //                                                 'h-4 w-4 mr-2',
// //                                                 loadingNodes && 'animate-spin'
// //                                             )}
// //                                         />
// //                                         Refresh
// //                                     </Button>
// //                                     <div className="flex items-center border rounded-md overflow-hidden">
// //                                         <Button
// //                                             variant={
// //                                                 viewMode === 'grid'
// //                                                     ? 'secondary'
// //                                                     : 'ghost'
// //                                             }
// //                                             size="sm"
// //                                             className="rounded-none px-3 h-8"
// //                                             onClick={() => setViewMode('grid')}
// //                                             disabled={installing}
// //                                         >
// //                                             Grid
// //                                         </Button>
// //                                         <Button
// //                                             variant={
// //                                                 viewMode === 'list'
// //                                                     ? 'secondary'
// //                                                     : 'ghost'
// //                                             }
// //                                             size="sm"
// //                                             className="rounded-none px-3 h-8"
// //                                             onClick={() => setViewMode('list')}
// //                                             disabled={installing}
// //                                         >
// //                                             List
// //                                         </Button>
// //                                     </div>
// //                                 </div>
// //                             </div>

// //                             <ScrollArea className="h-[450px] py-4 px-4">
// //                                 {loadingNodes ? (
// //                                     <NodeLoadingState />
// //                                 ) : fetchNodesError ? (
// //                                     <NodeErrorState
// //                                         errorMessage={fetchNodesError}
// //                                         onRetry={fetchNodes}
// //                                         disabled={installing}
// //                                     />
// //                                 ) : nodes.length === 0 ? (
// //                                     <NodeEmptyState />
// //                                 ) : viewMode === 'grid' ? (
// //                                     <NodeGrid
// //                                         nodes={nodes}
// //                                         selectedNode={selectedNode}
// //                                         onSelect={setSelectedNode}
// //                                         disabled={installing}
// //                                     />
// //                                 ) : (
// //                                     <NodeList
// //                                         nodes={nodes}
// //                                         selectedNode={selectedNode}
// //                                         onSelect={setSelectedNode}
// //                                         disabled={installing}
// //                                     />
// //                                 )}
// //                             </ScrollArea>
// //                         </>
// //                     )}
// //                 </div>
// //                 {installationStatus !== 'success' &&
// //                     installationStatus !== 'error' && (
// //                         <DialogFooter className="shrink-0">
// //                             <Button
// //                                 variant="outline"
// //                                 onClick={onClose}
// //                                 disabled={installing}
// //                             >
// //                                 Cancel
// //                             </Button>
// //                             <Button
// //                                 onClick={handleInstall}
// //                                 disabled={
// //                                     installing || !selectedNode || loadingNodes
// //                                 }
// //                             >
// //                                 {installing ? (
// //                                     <>
// //                                         <Loader2 className="h-4 w-4 mr-2 animate-spin" />
// //                                         Installing...
// //                                     </>
// //                                 ) : (
// //                                     'Install'
// //                                 )}
// //                             </Button>
// //                         </DialogFooter>
// //                     )}
// //             </DialogContent>
// //         </Dialog>
// //     );
// // };

// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//     Dialog,
//     DialogContent,
//     DialogHeader,
//     DialogTitle,
//     DialogFooter,
//     DialogDescription,
// } from '@/components/ui/dialog';
// import { ScrollArea } from '@/components/ui/scroll-area';
// import { Button } from '@/components/ui/button';
// import { Loader2, RefreshCw } from 'lucide-react';
// import { cn } from '@/lib/utils';

// import { NodeLoadingState } from './NodeLoadingState';
// import { NodeErrorState } from './NodeErrorState';
// import { NodeEmptyState } from './NodeEmptyState';
// import { NodeGrid } from './NodeGrid';
// import { NodeList } from './NodeList';
// import { InstallationSuccess } from './InstallationSuccess';
// import { InstallationError } from './InstallationError';

// import { useToast } from '@/hooks/use-toast';
// import { handleErrorApi } from '@/lib/utils';

// import { apiConfig } from '@/services/apiConfig';
// import { useAuth } from '@/hooks/use-auth';
// import type {
//     NodeSchemaType,
//     NodeTierResType,
// } from '@/validation/nodetierSchema';
// import type { ApiSchemaType } from '@/validation/apiSchema';
// import { useNodes } from '@/hooks/use-nodes';

// interface NodeWithTier extends NodeSchemaType {
//     tierInfo?: NodeTierResType['data'];
//     expiresIn?: number;
// }

// interface InstallDialogProps {
//     api: ApiSchemaType;
//     open: boolean;
//     onClose: () => void;
// }

// export const InstallDialog = ({ api, open, onClose }: InstallDialogProps) => {
//     const { toast } = useToast();
//     const navigate = useNavigate();
//     const { state } = useAuth();
//     const { isAuthenticated } = state;

//     const [selectedNode, setSelectedNode] = useState<NodeWithTier | null>(null);
//     const [installing, setInstalling] = useState(false);
//     const [installationStatus, setInstallationStatus] = useState<
//         'idle' | 'loading' | 'success' | 'error'
//     >('idle');

//     const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
//     const [errorMessage, setErrorMessage] = useState<string>('');

//     const nodesQuery = useNodes({
//         enabled: isAuthenticated && open,
//         includeTiers: true,
//     });
//     const {
//         data: nodesData = [],
//         error: fetchNodesError,
//         isLoading: loadingNodes,
//         isFetching: fetchingNodes,
//     } = nodesQuery;

//     const handleInstall = async () => {
//         if (!selectedNode) {
//             toast({
//                 title: 'Error',
//                 description: 'Please select a node to install the API.',
//                 variant: 'destructive',
//             });
//             return;
//         }
//         setInstalling(true);
//         setInstallationStatus('loading');
//         try {
//             const payload = {
//                 nodeId: selectedNode.id,
//                 apiId: api.id,
//             };
//             const response = await apiConfig.deployApi(payload);
//             if (!response.payload) throw new Error('Failed to deploy API');

//             console.log('Install result:', response.payload);
//             setInstallationStatus('success');
//             toast({
//                 title: 'Success',
//                 description: `API ${api.name} installed successfully!`,
//             });
//         } catch (err) {
//             console.error('Error installing API:', err);
//             setInstallationStatus('error');
//             setErrorMessage(
//                 err instanceof Error
//                     ? err.message
//                     : 'Unknown error occurred during installation'
//             );
//             handleErrorApi(err);
//         } finally {
//             setInstalling(false);
//         }
//     };

//     const resetState = () => {
//         setSelectedNode(null);
//         setInstallationStatus('idle');
//         setInstalling(false);
//         setErrorMessage('');
//     };

//     const handleViewNode = () => {
//         if (selectedNode) {
//             onClose();
//             resetState();
//             navigate(`/my-node`);
//             // navigate(`/nodes/${selectedNode.id}?tab=apis`);
//         }
//     };

//     const handleContactSupport = () => {
//         window.open(
//             'mailto:support@apihub.com?subject=API Installation Error',
//             '_blank'
//         );
//     };

//     return (
//         <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
//             <DialogContent className="sm:max-w-[700px] flex flex-col h-[650px]">
//                 <DialogHeader className="shrink-0">
//                     <DialogTitle>Install API to Node</DialogTitle>
//                     <DialogDescription>
//                         Select a node to install the {api.name} API
//                     </DialogDescription>
//                 </DialogHeader>
//                 <div className="flex-1 overflow-hidden">
//                     {installationStatus === 'success' ? (
//                         <InstallationSuccess
//                             api={api}
//                             selectedNode={selectedNode}
//                             onClose={() => {
//                                 onClose();
//                                 resetState();
//                             }}
//                             onViewNode={handleViewNode}
//                         />
//                     ) : installationStatus === 'error' ? (
//                         <InstallationError
//                             api={api}
//                             errorMessage={errorMessage}
//                             onRetry={() => setInstallationStatus('idle')}
//                             onClose={() => {
//                                 onClose();
//                                 resetState();
//                             }}
//                             onContactSupport={handleContactSupport}
//                         />
//                     ) : (
//                         <>
//                             <div className="flex justify-between items-center mb-4 px-4">
//                                 <div className="text-sm text-muted-foreground">
//                                     {nodesData.length}{' '}
//                                     {nodesData.length === 1 ? 'node' : 'nodes'}{' '}
//                                     available
//                                 </div>
//                                 <div className="flex items-center space-x-2">
//                                     <Button
//                                         variant="outline"
//                                         size="sm"
//                                         onClick={() => nodesQuery.refetch()}
//                                         disabled={installing}
//                                     >
//                                         <RefreshCw
//                                             className={cn(
//                                                 'h-4 w-4 mr-2',
//                                                 fetchingNodes && 'animate-spin'
//                                             )}
//                                         />
//                                         Refresh
//                                     </Button>
//                                     <div className="flex items-center border rounded-md overflow-hidden">
//                                         <Button
//                                             variant={
//                                                 viewMode === 'grid'
//                                                     ? 'secondary'
//                                                     : 'ghost'
//                                             }
//                                             size="sm"
//                                             className="rounded-none px-3 h-8"
//                                             onClick={() => setViewMode('grid')}
//                                             disabled={installing}
//                                         >
//                                             Grid
//                                         </Button>
//                                         <Button
//                                             variant={
//                                                 viewMode === 'list'
//                                                     ? 'secondary'
//                                                     : 'ghost'
//                                             }
//                                             size="sm"
//                                             className="rounded-none px-3 h-8"
//                                             onClick={() => setViewMode('list')}
//                                             disabled={installing}
//                                         >
//                                             List
//                                         </Button>
//                                     </div>
//                                 </div>
//                             </div>

//                             <ScrollArea className="h-[450px] py-4 px-4">
//                                 {loadingNodes || fetchingNodes ? (
//                                     <NodeLoadingState />
//                                 ) : fetchNodesError ? (
//                                     <NodeErrorState
//                                         errorMessage={fetchNodesError.message}
//                                         onRetry={() => nodesQuery.refetch()}
//                                         disabled={installing}
//                                         loading={fetchingNodes || loadingNodes}
//                                     />
//                                 ) : nodesData.length === 0 ? (
//                                     <NodeEmptyState />
//                                 ) : viewMode === 'grid' ? (
//                                     <NodeGrid
//                                         nodes={nodesData}
//                                         selectedNode={selectedNode}
//                                         onSelect={setSelectedNode}
//                                         disabled={installing}
//                                     />
//                                 ) : (
//                                     <NodeList
//                                         nodes={nodesData}
//                                         selectedNode={selectedNode}
//                                         onSelect={setSelectedNode}
//                                         disabled={installing}
//                                     />
//                                 )}
//                             </ScrollArea>
//                         </>
//                     )}
//                 </div>
//                 {installationStatus !== 'success' &&
//                     installationStatus !== 'error' && (
//                         <DialogFooter className="shrink-0">
//                             <Button
//                                 variant="outline"
//                                 onClick={onClose}
//                                 disabled={installing}
//                             >
//                                 Cancel
//                             </Button>
//                             <Button
//                                 onClick={handleInstall}
//                                 disabled={
//                                     installing || !selectedNode || loadingNodes
//                                 }
//                             >
//                                 {installing ? (
//                                     <>
//                                         <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//                                         Installing...
//                                     </>
//                                 ) : (
//                                     'Install'
//                                 )}
//                             </Button>
//                         </DialogFooter>
//                     )}
//             </DialogContent>
//         </Dialog>
//     );
// };
