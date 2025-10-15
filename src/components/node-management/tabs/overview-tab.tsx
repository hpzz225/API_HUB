'use client';

import { useMemo, useState } from 'react';
import {
    useNodeTierById,
    useUpgradeNode,
    useCurrentNodeTiers,
    usePods,
} from '@/hooks/use-node';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import {
    RefreshCw,
    Server,
    ChevronRight,
    Clock,
    CreditCard,
    Package,
    Calendar,
    ArrowUpCircle,
    Copy,
    Info,
    ExternalLink,
    Key,
    Cpu,
    MemoryStickIcon as Memory,
    Database,
    Layers,
    LinkIcon,
    ArrowRight,
    AlertTriangle,
    RotateCw,
    XCircle,
    Activity,
} from 'lucide-react';
import { NodeStatusBadge } from '@/components/customs/node-status-badge';
import type {
    NodeSchemaType,
    NodeTierSchemaType,
} from '@/validation/nodetierSchema';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Link } from 'react-router-dom';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { apiConfig } from '@/services/apiConfig';
import { formatPrice } from '@/lib/utils';
import { ApiDetailSchemaType } from '@/validation/apiSchema';

interface OverviewTabProps {
    node: NodeSchemaType;
    nodeTierFromMap: NodeTierSchemaType | null;
    apiDetail?: ApiDetailSchemaType;
    refetchApiDetail: () => void;
    isFetchingApiDetail: boolean;
}

export function OverviewTab({
    node,
    nodeTierFromMap,
    apiDetail,
    refetchApiDetail,
    isFetchingApiDetail,
}: OverviewTabProps) {
    const { toast } = useToast();

    // Check if node is removed
    const isNodeRemoved = node?.state.toLowerCase() === 'removed';

    // Fetch pods list - skip if node is removed
    const {
        data: pods,
        refetch: refetchPods,
        isFetching: isFetchingPods,
    } = usePods(node?.id, node?.apiId, !isNodeRemoved);

    const { data: nodeTierFromApi, isLoading: isLoadingNodeTier } =
        useNodeTierById(
            nodeTierFromMap ? undefined : node?.nodeTierId,
            !nodeTierFromMap && !!node?.nodeTierId
        );

    const { data: currentTiers = [], isLoading: isLoadingCurrentTiers } =
        useCurrentNodeTiers();

    const upgradeNode = useUpgradeNode();
    const [upgradingTierId, setUpgradingTierId] = useState<string | null>(null);
    const [isUpgradeDialogOpen, setIsUpgradeDialogOpen] = useState(false);
    const [selectedUpgradeTier, setSelectedUpgradeTier] =
        useState<NodeTierSchemaType | null>(null);
    const [apiKey, setApiKey] = useState(node.apiKey);
    const [isRegenerating, setIsRegenerating] = useState(false);

    const nodeTier = nodeTierFromMap || nodeTierFromApi;

    // Check endpoint status - for removed nodes, always show as disabled
    const isEndpointReady = useMemo(() => {
        if (isNodeRemoved) return false; // Always disabled for removed nodes
        if (!pods || pods.length === 0) return false;
        return pods.every((pod) => pod.status?.toLowerCase() === 'running');
    }, [pods, isNodeRemoved]);

    const getCurrentPrice = () => {
        if (!nodeTier || !nodeTier.prices || nodeTier.prices.length === 0)
            return null;
        const matchingPrice = nodeTier.prices.find(
            (price) => price.interval === node.interval
        );
        return matchingPrice || nodeTier.prices[0];
    };

    const currentPrice = getCurrentPrice();

    const getUpgradableTiers = () => {
        if (!currentTiers || !nodeTier || isNodeRemoved) return []; // No upgrades for removed nodes
        const currentTierValue = nodeTier.tierValue || 0;
        return currentTiers.filter((tier) => {
            if (tier.id === node.nodeTierId) return false;
            if (tier.forProvider) return false;
            if ((tier.tierValue || 0) < currentTierValue) return false;
            return true;
        });
    };

    const upgradableTiers = getUpgradableTiers();

    const handleOpenUpgradeDialog = (tier: NodeTierSchemaType) => {
        setSelectedUpgradeTier(tier);
        setIsUpgradeDialogOpen(true);
    };

    const handleUpgrade = async () => {
        if (!selectedUpgradeTier) return;
        setUpgradingTierId(selectedUpgradeTier.id);
        try {
            localStorage.setItem('paymentSource', 'client');
            await upgradeNode.mutateAsync({
                nodeId: node.id,
                newTierId: selectedUpgradeTier.id,
            });
            toast({
                title: 'Success',
                description: `Node upgraded to ${selectedUpgradeTier.name} tier.`,
                variant: 'default',
            });
            setIsUpgradeDialogOpen(false);
        } catch (error) {
            console.error('Upgrade failed:', error);
            toast({
                title: 'Error',
                description: 'Failed to upgrade node. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setUpgradingTierId(null);
        }
    };

    // Handle API key regeneration - disabled for removed nodes
    const handleRegenApiKey = async () => {
        if (isNodeRemoved) return; // Don't allow regen for removed nodes

        setIsRegenerating(true);
        try {
            const response = await apiConfig.regenApiKey(node.id);
            if (response.payload) {
                setApiKey(response.payload.message);
                toast({
                    title: 'Success',
                    description: 'API key regenerated successfully.',
                    variant: 'default',
                });
            } else {
                throw new Error('Failed to regenerate API key');
            }
        } catch (error) {
            console.error('Regenerate API key failed:', error);
            toast({
                title: 'Error',
                description: 'Failed to regenerate API key. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsRegenerating(false);
        }
    };

    const getSelectedTierPrice = () => {
        if (!selectedUpgradeTier || !selectedUpgradeTier.prices) return null;
        const matchingPrice = selectedUpgradeTier.prices.find(
            (price) => price.interval === node.interval
        );
        return (
            matchingPrice ||
            (selectedUpgradeTier.prices.length > 0
                ? selectedUpgradeTier.prices[0]
                : null)
        );
    };

    const selectedTierPrice = getSelectedTierPrice();

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: 'Copied',
            description: 'Copied to clipboard.',
            variant: 'default',
        });
    };

    if ((!nodeTier && isLoadingNodeTier) || isLoadingCurrentTiers) {
        return (
            <div className="h-full flex justify-center items-center">
                <div className="text-center">
                    <RefreshCw className="w-10 h-10 mx-auto animate-spin text-gray-400 mb-4" />
                    <span>Loading node details...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4 relative h-full overflow-y-auto pb-4">
            {(isFetchingApiDetail ||
                isFetchingPods ||
                upgradeNode.isPending ||
                isRegenerating) && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                    <div className="text-center">
                        <RefreshCw className="w-8 h-8 animate-spin text-gray-400 mb-2" />
                        <span>
                            {isRegenerating
                                ? 'Regenerating API key...'
                                : upgradeNode.isPending
                                ? 'Updating...'
                                : 'Fetching details...'}
                        </span>
                    </div>
                </div>
            )}

            <div className="px-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-medium flex items-center">
                        <Activity className="w-4 h-4 mr-2 text-gray-500" />
                        <span>Node Overview</span>
                    </h2>
                    {!isNodeRemoved && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                refetchApiDetail();
                                refetchPods();
                            }}
                        >
                            <RefreshCw className="w-4 h-4" />
                        </Button>
                    )}
                </div>
            </div>

            <div className="px-4 space-y-4">
                {/* Endpoint Status */}
                <div className="bg-gray-50 p-4 rounded-md ">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <LinkIcon className="w-4 h-4 text-gray-500" />
                            <span className="font-medium">Endpoint Status</span>
                        </div>
                        <Badge
                            variant="outline"
                            className={
                                isNodeRemoved
                                    ? 'bg-red-100 text-red-800'
                                    : isEndpointReady
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-yellow-100 text-yellow-800'
                            }
                        >
                            {isNodeRemoved
                                ? 'Disabled'
                                : isEndpointReady
                                ? 'Enabled'
                                : 'Disabled'}
                        </Badge>
                    </div>
                    {isNodeRemoved ? (
                        <p className="text-sm text-red-600 mt-2 flex items-center">
                            <XCircle className="w-4 h-4 mr-1" />
                            The endpoint has been disabled because this node has
                            been removed.
                        </p>
                    ) : !isEndpointReady ? (
                        <p className="text-sm text-gray-500 mt-2">
                            The endpoint is being deployed. Please wait until
                            all pods are running or click Refresh to check
                            status.
                        </p>
                    ) : null}
                </div>

                {node.state.toLowerCase() === 'inactive' && (
                    <div className="col-span-full mb-4">
                        <div className="bg-blue-50 border border-blue-200 rounded-md p-3 text-blue-800">
                            <div className="flex items-start">
                                <Info className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0 text-blue-500" />
                                <div>
                                    <p className="font-medium">
                                        This node is currently inactive
                                    </p>
                                    <p className="text-sm mt-1">
                                        The node has been stopped and is not
                                        incurring charges. All services and
                                        endpoints associated with this node are
                                        unavailable.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Tier Info */}
                    <Card className="md:col-span-1">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-sm font-medium flex items-center">
                                    <Package className="w-4 h-4 mr-2 text-gray-500" />
                                    <span>Current Tier</span>
                                </h3>
                                <NodeStatusBadge status={node.state} />
                            </div>
                            <div className="space-y-3">
                                <div>
                                    <div className="text-xl font-bold">
                                        {nodeTier?.name || 'Unknown'}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        Tier Value:{' '}
                                        {nodeTier?.tierValue || 'N/A'}
                                    </div>
                                </div>
                                <div className="grid grid-cols-3 gap-2 text-center">
                                    <div className="bg-gray-50 rounded p-2">
                                        <Cpu className="w-4 h-4 mx-auto mb-1 text-gray-500" />
                                        <div className="text-xs font-medium">
                                            {nodeTier?.limitsCpu || 'N/A'}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            CPU
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 rounded p-2">
                                        <Memory className="w-4 h-4 mx-auto mb-1 text-gray-500" />
                                        <div className="text-xs font-medium">
                                            {nodeTier?.limitsMemory || 'N/A'}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            Memory
                                        </div>
                                    </div>
                                    <div className="bg-gray-50 rounded p-2">
                                        <Layers className="w-4 h-4 mx-auto mb-1 text-gray-500" />
                                        <div className="text-xs font-medium">
                                            {nodeTier?.maxPod || 'N/A'}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            Max Pods
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Billing Info */}
                    <Card className="md:col-span-1">
                        <CardContent className="p-4">
                            <h3 className="text-sm font-medium flex items-center mb-3">
                                <CreditCard className="w-4 h-4 mr-2 text-gray-500" />
                                <span>Billing Info</span>
                            </h3>
                            <div className="space-y-3">
                                <div>
                                    <div className="text-xl font-bold">
                                        {currentPrice
                                            ? formatPrice(currentPrice.amount)
                                            : 'N/A'}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                        {currentPrice
                                            ? `per ${currentPrice.interval}`
                                            : 'No pricing information'}
                                    </div>
                                </div>
                                <div className="space-y-1 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Billing Cycle:
                                        </span>
                                        <span className="font-medium">
                                            {node.interval || 'N/A'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Last Transaction:
                                        </span>
                                        <span className="font-medium truncate max-w-[150px]">
                                            {node.lastTransactionId || 'N/A'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-500">
                                            Expires:
                                        </span>
                                        <span className="font-medium">
                                            {node.outdateAt
                                                ? format(
                                                      new Date(node.outdateAt),
                                                      'dd/MM/yyyy',
                                                      { locale: vi }
                                                  )
                                                : 'N/A'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* API Info */}
                    <Card className="md:col-span-1">
                        <CardContent className="p-4">
                            <h3 className="text-sm font-medium flex items-center mb-3">
                                <Database className="w-4 h-4 mr-2 text-gray-500" />
                                <span>API Info</span>
                            </h3>
                            <div className="space-y-3">
                                <div>
                                    <div className="flex items-center justify-between">
                                        <div className="text-xl font-bold truncate">
                                            {apiDetail?.name || 'Loading...'}
                                        </div>
                                        {apiDetail && !isNodeRemoved && (
                                            <Link
                                                to={`/marketplace/${node.apiId}`}
                                                className="text-blue-500 hover:text-blue-700"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                            </Link>
                                        )}
                                    </div>
                                </div>

                                {/* API Key section - hidden for removed nodes */}
                                {!isNodeRemoved && (
                                    <div className="flex items-center justify-between">
                                        <div className="text-sm text-gray-500 flex items-center">
                                            <Key className="w-3 h-3 mr-1" />
                                            <span>API Key</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <TooltipProvider>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-7 text-xs"
                                                            onClick={() =>
                                                                copyToClipboard(
                                                                    apiKey
                                                                )
                                                            }
                                                        >
                                                            <span className="font-mono mr-1">
                                                                •••••••
                                                            </span>
                                                            <Copy className="w-3 h-3" />
                                                        </Button>
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>Copy API Key</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                            <TooltipProvider>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-7 text-xs"
                                                            onClick={
                                                                handleRegenApiKey
                                                            }
                                                            disabled={
                                                                isRegenerating
                                                            }
                                                        >
                                                            {isRegenerating ? (
                                                                <RefreshCw className="w-3 h-3 animate-spin mr-1" />
                                                            ) : (
                                                                <RotateCw className="w-3 h-3 mr-1" />
                                                            )}
                                                        </Button>
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>
                                                            Regenerate API Key
                                                        </p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        </div>
                                    </div>
                                )}

                                {/* Subdomains - show for all nodes but indicate status for removed */}
                                {node.subdomains &&
                                    node.subdomains.length > 0 && (
                                        <div>
                                            <div className="text-sm text-gray-500 flex items-center mb-1">
                                                <LinkIcon className="w-3 h-3 mr-1" />
                                                <span>Subdomains</span>
                                                {isNodeRemoved && (
                                                    <Badge
                                                        variant="destructive"
                                                        className="ml-2 text-xs"
                                                    >
                                                        Disabled
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="flex flex-wrap gap-1">
                                                {node.subdomains.map(
                                                    (subdomain, index) => (
                                                        <div
                                                            key={index}
                                                            className="inline-flex"
                                                        >
                                                            {isNodeRemoved ? (
                                                                <Badge
                                                                    variant="secondary"
                                                                    className="text-xs opacity-50 cursor-not-allowed"
                                                                >
                                                                    {subdomain}
                                                                    <XCircle className="w-3 h-3 ml-1" />
                                                                </Badge>
                                                            ) : (
                                                                <a
                                                                    href={`https://${subdomain}`}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="inline-flex"
                                                                >
                                                                    <Badge
                                                                        variant="secondary"
                                                                        className="text-xs hover:bg-gray-200 cursor-pointer transition-colors"
                                                                    >
                                                                        {
                                                                            subdomain
                                                                        }
                                                                        <ChevronRight className="w-3 h-3 ml-1" />
                                                                    </Badge>
                                                                </a>
                                                            )}
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {node.environmentVariables &&
                    Object.keys(node.environmentVariables).length > 0 && (
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="env-vars">
                                <AccordionTrigger className="text-sm font-medium py-2">
                                    <div className="flex items-center">
                                        <Server className="w-4 h-4 mr-2 text-gray-500" />
                                        <span>
                                            Node Environment Variables (
                                            {
                                                Object.keys(
                                                    node.environmentVariables
                                                ).length
                                            }
                                            )
                                        </span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="border rounded-md overflow-hidden">
                                        <table className="min-w-full divide-y divide-gray-200">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Key
                                                    </th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Value
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {Object.entries(
                                                    node.environmentVariables
                                                ).map(([key, value], index) => (
                                                    <tr key={index}>
                                                        <td className="px-4 py-2 text-sm font-medium">
                                                            {key}
                                                        </td>
                                                        <td className="px-4 py-2 text-sm">
                                                            <code className="bg-gray-100 px-1 py-0.5 rounded text-xs">
                                                                {isNodeRemoved
                                                                    ? '••••••••'
                                                                    : value}
                                                            </code>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    )}

                {apiDetail?.envVariables &&
                    Object.keys(apiDetail.envVariables).length > 0 && (
                        <Accordion
                            type="single"
                            collapsible
                            className="w-full mt-4"
                        >
                            <AccordionItem value="api-env-vars">
                                <AccordionTrigger className="text-sm font-medium py-2">
                                    <div className="flex items-center">
                                        <Database className="w-4 h-4 mr-2 text-gray-500" />
                                        <span>
                                            API Environment Variables (
                                            {
                                                Object.keys(
                                                    apiDetail.envVariables
                                                ).length
                                            }
                                            )
                                        </span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="border rounded-md overflow-hidden">
                                        <table className="min-w-full divide-y divide-gray-200">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Key
                                                    </th>
                                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Value
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {Object.entries(
                                                    apiDetail.envVariables
                                                ).map(([key, value], index) => (
                                                    <tr key={index}>
                                                        <td className="px-4 py-2 text-sm font-medium">
                                                            {key}
                                                        </td>
                                                        <td className="px-4 py-2 text-sm">
                                                            <code className="bg-gray-100 px-1 py-0.5 rounded text-xs">
                                                                {isNodeRemoved
                                                                    ? '••••••••'
                                                                    : value}
                                                            </code>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    )}

                {/* Upgrade Options Card */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium flex items-center">
                            <ArrowUpCircle className="w-4 h-4 mr-2 text-blue-500" />
                            <span>Upgrade Options</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                        {isNodeRemoved ? (
                            <div className="bg-red-50 p-4 rounded-md text-center">
                                <AlertTriangle className="w-5 h-5 mx-auto mb-2 text-red-500" />
                                <p className="text-red-600 font-medium">
                                    Cannot Upgrade
                                </p>
                                <p className="text-sm text-red-500 mt-1">
                                    This node has been removed. Please create a
                                    new node to use upgrade options.
                                </p>
                            </div>
                        ) : node.state.toLowerCase() === 'inactive' ? (
                            <div className="bg-gray-50 p-4 rounded-md text-center">
                                <Info className="w-5 h-5 mx-auto mb-2 text-gray-400" />
                                <p className="text-gray-500 font-medium">
                                    Upgrade Not Available
                                </p>
                                <p className="text-sm text-gray-500 mt-1">
                                    This node is currently inactive. You cannot
                                    upgrade an inactive node.
                                </p>
                            </div>
                        ) : !nodeTier ? (
                            <div className="bg-gray-50 p-4 rounded-md text-center">
                                <Info className="w-5 h-5 mx-auto mb-2 text-gray-400" />
                                <p className="text-gray-500 font-medium">
                                    No Tier Information Found
                                </p>
                                <p className="text-sm text-gray-500 mt-1">
                                    Unable to determine the current tier of the
                                    node. Please contact support for assistance.
                                </p>
                            </div>
                        ) : upgradableTiers && upgradableTiers.length > 0 ? (
                            <div className="space-y-4">
                                <div className="bg-gray-50 p-3 rounded-md">
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center">
                                            <Package className="w-4 h-4 mr-2 text-gray-500" />
                                            <span className="font-medium">
                                                Current: {nodeTier?.name}
                                            </span>
                                        </div>
                                        <Badge>Current</Badge>
                                    </div>
                                    <div className="grid grid-cols-4 gap-2 text-sm">
                                        <div>
                                            <span className="text-gray-500 text-xs">
                                                CPU
                                            </span>
                                            <div className="font-medium">
                                                {nodeTier?.limitsCpu || 'N/A'}
                                            </div>
                                        </div>
                                        <div>
                                            <span className="text-gray-500 text-xs">
                                                Memory
                                            </span>
                                            <div className="font-medium">
                                                {nodeTier?.limitsMemory ||
                                                    'N/A'}
                                            </div>
                                        </div>
                                        <div>
                                            <span className="text-gray-500 text-xs">
                                                Max Pods
                                            </span>
                                            <div className="font-medium">
                                                {nodeTier?.maxPod || 'N/A'}
                                            </div>
                                        </div>
                                        <div>
                                            <span className="text-gray-500 text-xs">
                                                Price ({node.interval})
                                            </span>
                                            <div className="font-medium">
                                                {currentPrice
                                                    ? `${currentPrice.amount.toLocaleString()} VND`
                                                    : 'N/A'}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    {upgradableTiers.map((tier) => {
                                        const matchingPrice = tier.prices?.find(
                                            (price) =>
                                                price.interval === node.interval
                                        );
                                        const price =
                                            matchingPrice ||
                                            (tier.prices &&
                                            tier.prices.length > 0
                                                ? tier.prices[0]
                                                : null);
                                        return (
                                            <div
                                                key={tier.id}
                                                className="border rounded-md p-3 hover:border-blue-200 transition-colors"
                                            >
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center">
                                                        <ArrowUpCircle className="w-4 h-4 mr-2 text-blue-500" />
                                                        <span className="font-medium">
                                                            {tier.name}
                                                        </span>
                                                    </div>
                                                    <Badge
                                                        variant="outline"
                                                        className="text-xs bg-blue-50 text-blue-700"
                                                    >
                                                        Tier Value:{' '}
                                                        {tier.tierValue ||
                                                            'N/A'}
                                                    </Badge>
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-sm mb-3">
                                                    <div>
                                                        <span className="text-gray-500 text-xs">
                                                            CPU
                                                        </span>
                                                        <div className="font-medium">
                                                            {tier.limitsCpu ||
                                                                'N/A'}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <span className="text-gray-500 text-xs">
                                                            Memory
                                                        </span>
                                                        <div className="font-medium">
                                                            {tier.limitsMemory ||
                                                                'N/A'}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <span className="text-gray-500 text-xs">
                                                            Max Pods
                                                        </span>
                                                        <div className="font-medium">
                                                            {tier.maxPod ||
                                                                'N/A'}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <span className="text-gray-500 text-xs">
                                                            Price (
                                                            {node.interval})
                                                        </span>
                                                        <div className="font-medium">
                                                            {price
                                                                ? `${price.amount.toLocaleString()} VND`
                                                                : 'N/A'}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="bg-gray-50 p-2 rounded-md mb-3 text-xs">
                                                    <div className="flex items-center text-gray-600 mb-1">
                                                        <Info className="w-3 h-3 mr-1" />
                                                        <span>
                                                            Comparison with
                                                            current tier
                                                        </span>
                                                    </div>
                                                    <div className="grid grid-cols-3 gap-2">
                                                        <div className="flex items-center">
                                                            <Cpu className="w-3 h-3 mr-1 text-gray-500" />
                                                            <span>
                                                                {
                                                                    nodeTier?.limitsCpu
                                                                }{' '}
                                                                <ArrowRight className="inline w-3 h-3 mx-1" />{' '}
                                                                {tier.limitsCpu}
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <Memory className="w-3 h-3 mr-1 text-gray-500" />
                                                            <span>
                                                                {
                                                                    nodeTier?.limitsMemory
                                                                }{' '}
                                                                <ArrowRight className="inline w-3 h-3 mx-1" />{' '}
                                                                {
                                                                    tier.limitsMemory
                                                                }
                                                            </span>
                                                        </div>
                                                        <div className="flex items-center">
                                                            <Layers className="w-3 h-3 mr-1 text-gray-500" />
                                                            <span>
                                                                {
                                                                    nodeTier?.maxPod
                                                                }{' '}
                                                                <ArrowRight className="inline w-3 h-3 mx-1" />{' '}
                                                                {tier.maxPod}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex justify-end">
                                                    <Button
                                                        variant="default"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleOpenUpgradeDialog(
                                                                tier
                                                            )
                                                        }
                                                        disabled={
                                                            upgradingTierId ===
                                                                tier.id ||
                                                            upgradeNode.isPending
                                                        }
                                                    >
                                                        {upgradingTierId ===
                                                        tier.id ? (
                                                            <>
                                                                <RefreshCw className="w-3 h-3 mr-1 animate-spin" />
                                                                Processing...
                                                            </>
                                                        ) : (
                                                            <>
                                                                <ArrowUpCircle className="w-3 h-3 mr-1" />
                                                                Upgrade to{' '}
                                                                {tier.name}
                                                            </>
                                                        )}
                                                    </Button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            <div className="bg-gray-50 p-4 rounded-md text-center">
                                <Info className="w-5 h-5 mx-auto mb-2 text-gray-400" />
                                <p className="text-gray-500 font-medium">
                                    No Upgrade Options Available
                                </p>
                                <p className="text-sm text-gray-500 mt-1">
                                    There are currently no tiers higher than
                                    your current tier.
                                </p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="timestamps">
                        <AccordionTrigger className="text-sm font-medium py-2">
                            <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-2 text-gray-500" />
                                <span>Timestamps</span>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-2">
                                <div className="bg-gray-50 p-3 rounded-md">
                                    <div className="text-xs text-gray-500 mb-1">
                                        Created
                                    </div>
                                    <div className="text-sm font-medium">
                                        {format(
                                            new Date(node.createdAt),
                                            'dd/MM/yyyy HH:mm',
                                            { locale: vi }
                                        )}
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-md">
                                    <div className="text-xs text-gray-500 mb-1">
                                        Updated
                                    </div>
                                    <div className="text-sm font-medium">
                                        {format(
                                            new Date(node.updatedAt),
                                            'dd/MM/yyyy HH:mm',
                                            { locale: vi }
                                        )}
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-md">
                                    <div className="text-xs text-gray-500 mb-1">
                                        Expires
                                    </div>
                                    <div className="text-sm font-medium flex items-center">
                                        {node.outdateAt ? (
                                            <>
                                                {format(
                                                    new Date(node.outdateAt),
                                                    'dd/MM/yyyy HH:mm',
                                                    { locale: vi }
                                                )}
                                                <Calendar className="w-4 h-4 ml-2 text-gray-400" />
                                            </>
                                        ) : (
                                            'N/A'
                                        )}
                                    </div>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>

                {/* Upgrade Dialog - Only show for non-removed nodes */}
                {!isNodeRemoved && (
                    <Dialog
                        open={isUpgradeDialogOpen}
                        onOpenChange={setIsUpgradeDialogOpen}
                    >
                        <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle className="flex items-center gap-2">
                                    <ArrowUpCircle className="h-5 w-5 text-blue-500" />
                                    <span>Confirm Node Upgrade</span>
                                </DialogTitle>
                                <DialogDescription className="pt-2">
                                    <p className="mb-2">
                                        Are you sure you want to upgrade this
                                        node from{' '}
                                        <span className="font-medium">
                                            {nodeTier?.name}
                                        </span>{' '}
                                        to{' '}
                                        <span className="font-medium">
                                            {selectedUpgradeTier?.name}
                                        </span>
                                        ?
                                    </p>
                                    <div className="mt-4 border rounded-md overflow-hidden">
                                        <div className="bg-gray-50 px-4 py-2 text-sm font-medium">
                                            Resource Changes
                                        </div>
                                        <div className="p-4">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <h4 className="text-sm font-medium mb-2">
                                                        Current Resources
                                                    </h4>
                                                    <ul className="space-y-2 text-sm">
                                                        <li className="flex items-center">
                                                            <Cpu className="w-4 h-4 mr-2 text-gray-500" />
                                                            <span>
                                                                CPU:{' '}
                                                                {nodeTier?.limitsCpu ||
                                                                    'N/A'}
                                                            </span>
                                                        </li>
                                                        <li className="flex items-center">
                                                            <Memory className="w-4 h-4 mr-2 text-gray-500" />
                                                            <span>
                                                                Memory:{' '}
                                                                {nodeTier?.limitsMemory ||
                                                                    'N/A'}
                                                            </span>
                                                        </li>
                                                        <li className="flex items-center">
                                                            <Layers className="w-4 h-4 mr-2 text-gray-500" />
                                                            <span>
                                                                Max Pods:{' '}
                                                                {nodeTier?.maxPod ||
                                                                    'N/A'}
                                                            </span>
                                                        </li>
                                                        <li className="flex items-center">
                                                            <CreditCard className="w-4 h-4 mr-2 text-gray-500" />
                                                            <span>
                                                                Price:{' '}
                                                                {currentPrice
                                                                    ? formatPrice(
                                                                          currentPrice.amount
                                                                      )
                                                                    : 'N/A'}
                                                            </span>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div>
                                                    <h4 className="text-sm font-medium mb-2">
                                                        New Resources
                                                    </h4>
                                                    <ul className="space-y-2 text-sm">
                                                        <li className="flex items-center">
                                                            <Cpu className="w-4 h-4 mr-2 text-blue-500" />
                                                            <span>
                                                                CPU:{' '}
                                                                {selectedUpgradeTier?.limitsCpu ||
                                                                    'N/A'}
                                                            </span>
                                                        </li>
                                                        <li className="flex items-center">
                                                            <Memory className="w-4 h-4 mr-2 text-blue-500" />
                                                            <span>
                                                                Memory:{' '}
                                                                {selectedUpgradeTier?.limitsMemory ||
                                                                    'N/A'}
                                                            </span>
                                                        </li>
                                                        <li className="flex items-center">
                                                            <Layers className="w-4 h-4 mr-2 text-blue-500" />
                                                            <span>
                                                                Max Pods:{' '}
                                                                {selectedUpgradeTier?.maxPod ||
                                                                    'N/A'}
                                                            </span>
                                                        </li>
                                                        <li className="flex items-center">
                                                            <CreditCard className="w-4 h-4 mr-2 text-blue-500" />
                                                            <span>
                                                                Price:
                                                                {selectedTierPrice
                                                                    ? formatPrice(
                                                                          selectedTierPrice.amount
                                                                      )
                                                                    : 'N/A'}
                                                            </span>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md text-amber-700 text-sm">
                                        <div className="flex items-start">
                                            <AlertTriangle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <p className="font-medium">
                                                    Important Information
                                                </p>
                                                <ul className="mt-1 list-disc pl-5 space-y-1">
                                                    <li>
                                                        Your node will be
                                                        upgraded immediately
                                                    </li>
                                                    <li>
                                                        You will be billed at
                                                        the new rate starting
                                                        from the next billing
                                                        cycle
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
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter className="flex space-x-2 justify-end">
                                <Button
                                    variant="outline"
                                    onClick={() =>
                                        setIsUpgradeDialogOpen(false)
                                    }
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="default"
                                    onClick={handleUpgrade}
                                    disabled={upgradeNode.isPending}
                                    className="bg-blue-600 hover:bg-blue-700"
                                >
                                    {upgradeNode.isPending ? (
                                        <>
                                            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                            Processing...
                                        </>
                                    ) : (
                                        'Confirm Upgrade'
                                    )}
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                )}
            </div>
        </div>
    );
}
