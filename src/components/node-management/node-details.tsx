import { useState, useEffect } from 'react';
import { useRedeploy, useRefundNode } from '@/hooks/use-node';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Server, ChevronRight, AlertTriangle, RefreshCw } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { NodeStatusBadge } from '@/components/customs/node-status-badge';
import { ExpirationBadge } from '@/components/customs/expiration-badge';
import { RenewNodeButton } from './renew-node-button';

import { ResourcesTab } from './tabs/resource-tab';
import { OverviewTab } from './tabs/overview-tab';
import { PodsTab } from './tabs/pods-tab';
import {
    formatDate,
    handleErrorApi,
    isNodeNearExpiration,
    isNodeExpired,
} from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useApiDetail } from '@/hooks/use-api';
import type {
    NodeSchemaType,
    NodeTierSchemaType,
} from '@/validation/nodetierSchema';

interface NodeDetailsProps {
    node?: NodeSchemaType | null;
    nodeTierFromMap: NodeTierSchemaType | null;
}

export function NodeDetails({ node, nodeTierFromMap }: NodeDetailsProps) {
    const [activeTab, setActiveTab] = useState('overview');
    const [isRefundDialogOpen, setIsRefundDialogOpen] = useState(false);
    const [isRedeployModalOpen, setIsRedeployModalOpen] = useState(false);
    const [apiEnvVars, setApiEnvVars] = useState<Record<string, string>>({});

    const { toast } = useToast();
    const refundNode = useRefundNode();
    const redeployNode = useRedeploy();
    const {
        data: apiDetail,
        refetch: refetchApiDetail,
        isFetching: isFetchingApiDetail,
    } = useApiDetail(node?.apiId);

    const isNodeRemoved = node?.state.toLowerCase() === 'removed';

    useEffect(() => {
        if (isNodeRemoved) {
            setActiveTab('overview');
        }
    }, [isNodeRemoved]);

    const handleOpenRedeployModal = () => {
        // Initialize with API environment variables instead of node env vars
        setApiEnvVars(apiDetail?.envVariables || {});
        setIsRedeployModalOpen(true);
    };

    const handleUpdateApiEnvVar = (key: string, value: string) => {
        setApiEnvVars((prev) => ({ ...prev, [key]: value }));
    };

    const handleReDeploy = async () => {
        if (!node?.id) {
            toast({
                title: 'Error',
                description: 'No valid node selected for redeployment.',
                variant: 'destructive',
            });
            return;
        }
        try {
            await redeployNode.mutateAsync({
                nodeId: node.id,
                envList: apiEnvVars, // Send API env vars instead of node env vars
            });
            toast({
                title: 'Success',
                description:
                    'Node redeployed successfully with updated API environment variables.',
                variant: 'default',
            });
            setIsRedeployModalOpen(false);
            // Refetch API detail to get updated env vars
            refetchApiDetail();
        } catch (error) {
            handleErrorApi(error);
        }
    };

    const handleRefund = async () => {
        if (!node?.id) return;
        try {
            await refundNode.mutateAsync(node.id);
            toast({
                title: 'Success',
                description:
                    'Node refunded successfully. Your refund is being processed.',
                variant: 'default',
            });
            setIsRefundDialogOpen(false);
        } catch (error) {
            handleErrorApi(error);
        }
    };

    if (!node) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-6 text-gray-500">
                <Server className="w-12 h-12 mb-3 opacity-20" />
                <h3 className="text-lg font-medium">No node selected</h3>
                <p className="text-center mt-1 text-sm">
                    Please select a node from the list on the left to view
                    details
                </p>
                <div className="mt-3 flex items-center text-xs text-blue-500">
                    <ChevronRight className="w-3 h-3 mr-1 animate-pulse" />
                    <span>Click on a node to view details</span>
                </div>
            </div>
        );
    }

    const needsRenewal =
        isNodeNearExpiration(node.outdateAt) || isNodeExpired(node.outdateAt);

    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b sticky top-0 bg-white z-10 flex-shrink-0">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <Server className="w-4 h-4 mr-2 text-gray-500" />
                        <div>
                            <h2 className="text-lg font-bold">{node.name}</h2>
                            <p className="text-xs text-gray-500">
                                ID: {node.id}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <NodeStatusBadge status={node.state} />
                        {node.outdateAt && !isNodeRemoved && (
                            <ExpirationBadge
                                outdateAt={node.outdateAt}
                                size="sm"
                            />
                        )}
                    </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                    <p className="text-xs text-gray-500">
                        Created: {formatDate(node.createdAt)}
                    </p>
                    <div className="flex gap-2">
                        {!isNodeRemoved &&
                            needsRenewal &&
                            node.state.toLowerCase() !== 'inactive' && (
                                <RenewNodeButton node={node} />
                            )}
                        {!isNodeRemoved &&
                            node.state.toLowerCase() === 'inactive' && (
                                <RenewNodeButton node={node} />
                            )}
                        {!isNodeRemoved &&
                            node.state.toLowerCase() === 'active' &&
                            apiDetail?.envVariables &&
                            Object.keys(apiDetail.envVariables).length > 0 && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleOpenRedeployModal}
                                    className="border-blue-200 text-blue-600 hover:bg-blue-50"
                                >
                                    <RefreshCw className="w-4 h-4 mr-1" />
                                    Redeploy
                                </Button>
                            )}
                        {!isNodeRemoved &&
                            node.state.toLowerCase() === 'active' &&
                            !needsRenewal && (
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => setIsRefundDialogOpen(true)}
                                    disabled={refundNode.isPending}
                                    className="bg-red-600 hover:bg-red-700"
                                >
                                    {refundNode.isPending
                                        ? 'Processing...'
                                        : 'Refund Node'}
                                </Button>
                            )}
                    </div>
                </div>
            </div>

            <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="flex-grow flex flex-col overflow-hidden"
            >
                <div className="px-4 pt-4">
                    <TabsList className="grid grid-cols-3 mb-4 flex-shrink-0">
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="resources" disabled={isNodeRemoved}>
                            Resources
                        </TabsTrigger>
                        <TabsTrigger value="pods" disabled={isNodeRemoved}>
                            Pods & Logs
                        </TabsTrigger>
                    </TabsList>
                </div>
                <div className="flex-grow overflow-auto">
                    <TabsContent value="overview" className="mt-0 h-full">
                        <OverviewTab
                            node={node}
                            nodeTierFromMap={nodeTierFromMap}
                            apiDetail={apiDetail}
                            refetchApiDetail={refetchApiDetail}
                            isFetchingApiDetail={isFetchingApiDetail}
                        />
                    </TabsContent>
                    {!isNodeRemoved && (
                        <>
                            <TabsContent
                                value="resources"
                                className="mt-0 h-full"
                            >
                                <ResourcesTab
                                    node={node}
                                    nodeTierFromMap={nodeTierFromMap}
                                />
                            </TabsContent>
                            <TabsContent value="pods" className="mt-0 h-full">
                                <PodsTab node={node} />
                            </TabsContent>
                        </>
                    )}
                </div>
            </Tabs>

            <Dialog
                open={isRefundDialogOpen}
                onOpenChange={setIsRefundDialogOpen}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                            Confirm Node Refund
                        </DialogTitle>
                        <DialogDescription className="pt-2">
                            <p className="mb-2">
                                Are you sure you want to refund this node? This
                                action will:
                            </p>
                            <ul className="list-disc pl-5 space-y-1 text-sm">
                                <li>
                                    Immediately stop all services running on
                                    this node
                                </li>
                                <li>Make the API endpoint inaccessible</li>
                                <li>
                                    Process a refund for the remaining
                                    subscription period
                                </li>
                                <li>
                                    Keep your node configuration in our system
                                    for reference
                                </li>
                            </ul>
                            <div className="mt-3 p-2 bg-amber-50 border border-amber-200 rounded-md text-amber-700 text-sm">
                                <div className="flex items-start">
                                    <AlertTriangle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                                    <p>
                                        The refund will be processed according
                                        to our refund policy.
                                    </p>
                                </div>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex space-x-2 justify-end">
                        <Button
                            variant="outline"
                            onClick={() => setIsRefundDialogOpen(false)}
                            disabled={refundNode.isPending}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleRefund}
                            disabled={refundNode.isPending}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            {refundNode.isPending ? (
                                <>
                                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                'Confirm Refund'
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Redeploy Modal - Only show for non-removed nodes and when API has env vars */}
            {!isNodeRemoved &&
                apiDetail?.envVariables &&
                Object.keys(apiDetail.envVariables).length > 0 && (
                    <Dialog
                        open={isRedeployModalOpen}
                        onOpenChange={setIsRedeployModalOpen}
                    >
                        <DialogContent className="max-w-2xl h-[80vh] flex flex-col">
                            <DialogHeader className="flex-shrink-0">
                                <DialogTitle className="flex items-center gap-2">
                                    <RefreshCw className="h-5 w-5 text-blue-500" />
                                    Redeploy Node with API Environment Variables
                                </DialogTitle>
                                <DialogDescription>
                                    Modify the API environment variables before
                                    redeploying your node. You can only edit the
                                    values of existing environment variables.
                                </DialogDescription>
                            </DialogHeader>
                            <ScrollArea className="flex-1">
                                <div className="space-y-4 p-4">
                                    <div>
                                        <h4 className="text-sm font-medium mb-3">
                                            API Environment Variables (
                                            {Object.keys(apiEnvVars).length})
                                        </h4>
                                        {Object.keys(apiEnvVars).length ===
                                        0 ? (
                                            <div className="text-center py-4 text-gray-500">
                                                <p className="text-sm">
                                                    No API environment variables
                                                    found
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="space-y-3">
                                                {Object.entries(apiEnvVars).map(
                                                    ([key, value]) => (
                                                        <div
                                                            key={key}
                                                            className="p-3 border rounded-lg bg-gray-50"
                                                        >
                                                            <div className="grid grid-cols-1 gap-2">
                                                                <div>
                                                                    <Label className="text-xs text-gray-500 font-medium">
                                                                        {key}
                                                                    </Label>
                                                                    <Input
                                                                        value={
                                                                            value
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            handleUpdateApiEnvVar(
                                                                                key,
                                                                                e
                                                                                    .target
                                                                                    .value
                                                                            )
                                                                        }
                                                                        className="mt-1"
                                                                        placeholder="Enter value..."
                                                                        disabled={
                                                                            redeployNode.isPending
                                                                        }
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md text-blue-700 text-sm">
                                        <div className="flex items-start">
                                            <RefreshCw className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <p className="font-medium">
                                                    Important Information
                                                </p>
                                                <ul className="mt-1 list-disc pl-5 space-y-1">
                                                    <li>
                                                        Only API environment
                                                        variable values can be
                                                        modified
                                                    </li>
                                                    <li>
                                                        The node will be
                                                        redeployed with the
                                                        updated values
                                                    </li>
                                                    <li>
                                                        This action may cause a
                                                        brief service
                                                        interruption
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </ScrollArea>
                            <DialogFooter className="flex space-x-2 justify-end pt-4 border-t flex-shrink-0">
                                <Button
                                    variant="outline"
                                    onClick={() =>
                                        setIsRedeployModalOpen(false)
                                    }
                                    disabled={redeployNode.isPending}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleReDeploy}
                                    disabled={redeployNode.isPending}
                                    className="bg-blue-600 hover:bg-blue-700"
                                >
                                    {redeployNode.isPending ? (
                                        <>
                                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                            Redeploying...
                                        </>
                                    ) : (
                                        <>
                                            <RefreshCw className="w-4 h-4 mr-2" />
                                            Redeploy with Updated Variables
                                        </>
                                    )}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                )}
        </div>
    );
}
