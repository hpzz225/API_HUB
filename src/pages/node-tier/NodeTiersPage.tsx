import { useEffect, useCallback, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { Grid, List } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiConfig } from '@/services/apiConfig';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

import type { NodeTierSchemaType } from '@/validation/nodetierSchema';
// import type { ApiSchemaType } from '@/validation/apiSchema';
import { handleErrorApi } from '@/lib/utils';

import { LoadingSpinner } from '@/components/customs/loading-spinner';
import { ErrorTierState } from '@/components/node-tier/error-tier-state';
import { EmptyTierState } from '@/components/node-tier/empty-tier-state';
import { NodeTierBanner } from '@/components/node-tier/node-tier-banner';
import { useAuth } from '@/hooks/use-auth';
import { NodeTierGrid } from '@/components/node-tier/node-tier-grid';
import { NodeTierTable } from '@/components/node-tier/node-tier-table';
import { NodeTierDetailDialog } from '@/components/node-tier/node-tier-detail-dialog';
// import { ApiSelectDialog } from '@/components/node-tier/api-select-dialog';

export default function NodeTiersPage() {
    // Auth state
    const { state } = useAuth();
    const { isAuthenticated } = state;

    // Router hooks
    // const navigate = useNavigate();
    const location = useLocation();

    // State declarations
    const [allTiers, setAllTiers] = useState<NodeTierSchemaType[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [tier, setTier] = useState<NodeTierSchemaType | null>(null);
    const [isLoadingDetail, setIsLoadingDetail] = useState(false);
    const [errorDetail, setErrorDetail] = useState<string | null>(null);
    // const [filteredApis, setFilteredApis] = useState<ApiSchemaType[]>([]);
    // const [isLoadingApis, setIsLoadingApis] = useState(false);
    // const [selectedApiId, setSelectedApiId] = useState<string | null>(null);
    // const [isPurchasing, setIsPurchasing] = useState(false);
    const [selectedTierId, setSelectedTierId] = useState<string | null>(null);
    // const [showApiSelectDialog, setShowApiSelectDialog] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
    const [activeTab, setActiveTab] = useState<'client' | 'provider'>('client');
    const { toast } = useToast();

    // Memoized fetchTierDetail
    const fetchTierDetail = useCallback(async (tierId: string) => {
        setIsLoadingDetail(true);
        setErrorDetail(null);
        try {
            const response = await apiConfig.getNodeTierById(tierId);
            if (!response || !response.payload) {
                throw new Error('Invalid API response');
            }
            setTier(response.payload.data);
        } catch (err) {
            console.error('Error fetching tier details:', err);
            setErrorDetail(
                err instanceof Error ? err.message : 'Unknown error'
            );
            handleErrorApi(err);
        } finally {
            setIsLoadingDetail(false);
        }
    }, []);
    // const saveStateAndRedirect = useCallback(
    //     (tierId: string, showDetailDialog = false) => {
    //         if (!tierId || !allTiers.some((t) => t.id === tierId)) {
    //             toast({
    //                 variant: 'destructive',
    //                 title: 'Lỗi',
    //                 description: 'ID tier không hợp lệ.',
    //             });
    //             return;
    //         }

    //         const redirectState = {
    //             redirect: location.pathname,
    //             nodeTierState: {
    //                 activeTab: ['client', 'provider'].includes(activeTab)
    //                     ? activeTab
    //                     : 'client',
    //                 selectedTierId: tierId,
    //                 viewMode: ['grid', 'table'].includes(viewMode)
    //                     ? viewMode
    //                     : 'grid',
    //                 showDetailDialog,
    //             },
    //         };

    //         navigate('/signin', { state: redirectState });
    //     },
    //     [allTiers, activeTab, viewMode, location.pathname, navigate, toast]
    // );

    useEffect(() => {
        if (!isAuthenticated) return;
        if (!allTiers || allTiers.length === 0) return;
        const savedState = location.state?.nodeTierState;
        if (!savedState || typeof savedState !== 'object') return;

        // Đặt giá trị mặc định
        const activeTabDefault =
            savedState.activeTab &&
            ['client', 'provider'].includes(savedState.activeTab)
                ? savedState.activeTab
                : 'client';
        const viewModeDefault =
            savedState.viewMode &&
            ['grid', 'table'].includes(savedState.viewMode)
                ? savedState.viewMode
                : 'grid';

        // Thiết lập trạng thái
        setActiveTab(activeTabDefault);
        setViewMode(viewModeDefault);

        // Xử lý preSelectedApiId nếu có
        // if (savedState.preSelectedApiId) {
        //     setSelectedApiId(savedState.preSelectedApiId);
        // }

        // Xử lý selectedTierId nếu có
        if (savedState.selectedTierId) {
            const isValidTierId = allTiers.some(
                (t) => t.id === savedState.selectedTierId
            );
            if (!isValidTierId) {
                toast({
                    variant: 'destructive',
                    title: 'Error',
                    description: 'Invalid tier ID.',
                });
                return;
            }

            setSelectedTierId(savedState.selectedTierId);
            if (savedState.showDetailDialog) {
                setDialogOpen(true);
                fetchTierDetail(savedState.selectedTierId);
            }
        }

        // Dọn dẹp trạng thái
        window.history.replaceState({}, document.title);
    }, [isAuthenticated, allTiers, fetchTierDetail, location.state, toast]);
    // Memoized fetchNodeTiers
    const fetchNodeTiers = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await apiConfig.getCurrentNodeTiers();
            if (response.status === 200 && response.payload.success) {
                setAllTiers(response.payload.data);
            } else {
                throw new Error('Unable to load tiers');
            }
        } catch (error) {
            console.error('Error fetching tier list:', error);
            setError(error instanceof Error ? error.message : 'Unknown error');
            handleErrorApi(error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Load node tiers when component mounts
    useEffect(() => {
        fetchNodeTiers();
    }, [fetchNodeTiers]);

    // const fetchUserApis = useCallback(async () => {
    //     setIsLoadingApis(true);
    //     try {
    //         const response = await apiConfig.getMyApis();
    //         const data = response.payload;
    //         if (data && data.data) {
    //             const filterPublishApi = data.data.filter(
    //                 (api) => api.state === 'Published'
    //             );
    //             setFilteredApis(filterPublishApi);
    //         } else {
    //             throw new Error('Unable to load APIs');
    //         }
    //     } catch (error) {
    //         console.error('Error fetching API list:', error);
    //         handleErrorApi(error);
    //         return false;
    //     } finally {
    //         setIsLoadingApis(false);
    //     }
    // }, []);
    // // const rentClientNode = useCallback(
    //     async (tierId: string) => {
    //         if (!isAuthenticated) {
    //             saveStateAndRedirect(tierId, false);
    //             return false;
    //         }

    //         setIsPurchasing(true);
    //         setSelectedTierId(tierId);
    //         try {
    //             const response = await apiConfig.createCheckoutSession(tierId);
    //             if (response.status === 200 && response.payload.success) {
    //                 window.location.href = response.payload.data;
    //                 return true;
    //             } else {
    //                 throw new Error(
    //                     response.payload.message || 'Unable to rent client node'
    //                 );
    //             }
    //         } catch (error) {
    //             console.error('Error renting client node:', error);
    //             handleErrorApi(error);
    //             return false;
    //         } finally {
    //             setIsPurchasing(false);
    //         }
    //     },
    //     [isAuthenticated, saveStateAndRedirect]
    // );
    // const rentProviderNode = useCallback(
    //     async (tierId: string, apiId: string) => {
    //         if (!isAuthenticated) {
    //             saveStateAndRedirect(tierId, false);
    //             return false;
    //         }

    //         setIsPurchasing(true);
    //         setSelectedTierId(tierId);
    //         try {
    //             const response = await apiConfig.addDemoNode(apiId, tierId);
    //             if (response.status === 200 && response.payload.success) {
    //                 window.location.href = response.payload.data;
    //                 return true;
    //             } else {
    //                 throw new Error(
    //                     response.payload.message ||
    //                         'Unable to rent provider node'
    //                 );
    //             }
    //         } catch (error) {
    //             console.error('Error renting provider node:', error);
    //             handleErrorApi(error);
    //             return false;
    //         } finally {
    //             setIsPurchasing(false);
    //         }
    //     },
    //     [isAuthenticated, saveStateAndRedirect]
    // );
    // Memoized tier sorting
    const sortedTiers = useMemo(() => {
        const providerTiers = allTiers.filter((tier) => tier.forProvider);
        const clientTiers = allTiers.filter((tier) => !tier.forProvider);
        const currentTiers =
            activeTab === 'provider' ? providerTiers : clientTiers;
        return currentTiers.sort((a, b) => {
            const aValue = Number(a.tierValue) || 0;
            const bValue = Number(b.tierValue) || 0;
            return aValue - bValue;
        });
    }, [allTiers, activeTab]);

    // const handleRentTier = useCallback(
    //     (tier: NodeTierSchemaType | null, showDetailDialog: boolean) => {
    //         if (!tier) {
    //             toast({
    //                 variant: 'destructive',
    //                 title: 'Lỗi',
    //                 description: 'Không tìm thấy thông tin tier.',
    //             });
    //             return;
    //         }

    //         if (!isAuthenticated) {
    //             saveStateAndRedirect(tier.id, showDetailDialog);
    //             return;
    //         }

    //         if (selectedTierId !== tier.id) {
    //             setSelectedTierId(tier.id);
    //         }

    //         if (showDetailDialog) {
    //             setDialogOpen(false);
    //         }

    //         if (tier.forProvider) {
    //             setShowApiSelectDialog(true);
    //             if (filteredApis.length === 0) {
    //                 fetchUserApis();
    //             }
    //         } else {
    //             rentClientNode(tier.id);
    //         }
    //     },
    //     [
    //         isAuthenticated,
    //         selectedTierId,
    //         saveStateAndRedirect,
    //         fetchUserApis,
    //         rentClientNode,
    //         filteredApis,
    //         toast,
    //     ]
    // );

    // const handleRentButtonClick = useCallback(
    //     (tier: NodeTierSchemaType) => {
    //         handleRentTier(tier, false);
    //     },
    //     [handleRentTier]
    // );

    // const handleDetailRentButtonClick = useCallback(
    //     (tier: NodeTierSchemaType) => {
    //         handleRentTier(tier, true);
    //     },
    //     [handleRentTier]
    // );
    // const handleApiSelectionContinue = useCallback(() => {
    //     if (selectedApiId && selectedTierId) {
    //         rentProviderNode(selectedTierId, selectedApiId);
    //         setShowApiSelectDialog(false);
    //     } else {
    //         toast({
    //             variant: 'destructive',
    //             title: 'Error',
    //             description: 'Please select an API to continue.',
    //         });
    //     }
    // }, [selectedApiId, selectedTierId, rentProviderNode, toast]);

    const viewTierDetails = useCallback(
        (tierId: string) => {
            setSelectedTierId(tierId);
            setDialogOpen(true);
            fetchTierDetail(tierId);
        },
        [fetchTierDetail]
    );

    return (
        <div>
            {/* Banner Section */}
            <NodeTierBanner activeTab={activeTab} />
            {/* Tabs and Tier Selection */}
            <div className="container mx-auto px-4 py-12">
                <Tabs
                    value={activeTab}
                    onValueChange={(value) =>
                        setActiveTab(value as 'provider' | 'client')
                    }
                    className="mb-6"
                >
                    <div className="max-w-3xl mx-auto text-center">
                        <TabsList>
                            <TabsTrigger value="client">
                                Client Tiers
                            </TabsTrigger>
                            <TabsTrigger value="provider">
                                Provider Tiers
                            </TabsTrigger>
                        </TabsList>
                        <div className="py-8">
                            <h2 className="text-2xl font-bold mb-4">
                                Flexible Infrastructure for All Needs
                            </h2>
                            <p className="text-gray-600">
                                {activeTab === 'provider'
                                    ? 'Choose a provider tier to host multiple API services with enterprise-grade infrastructure.'
                                    : 'Select a node tier to deploy and run your API services efficiently.'}
                            </p>
                        </div>
                    </div>
                    <div className="flex w-full justify-end space-x-2 py-6">
                        <ToggleGroup
                            type="single"
                            value={viewMode}
                            onValueChange={(value) =>
                                value && setViewMode(value as 'grid' | 'table')
                            }
                        >
                            <ToggleGroupItem
                                value="grid"
                                aria-label="Grid view"
                            >
                                <Grid className="h-4 w-4" />
                            </ToggleGroupItem>
                            <ToggleGroupItem
                                value="table"
                                aria-label="Table view"
                            >
                                <List className="h-4 w-4" />
                            </ToggleGroupItem>
                        </ToggleGroup>
                    </div>

                    {['client', 'provider'].map((tabValue) => (
                        <TabsContent
                            key={tabValue}
                            value={tabValue}
                            className="space-y-6"
                        >
                            {isLoading ? (
                                <LoadingSpinner
                                    size="lg"
                                    text="Loading tiers..."
                                    className="py-12"
                                />
                            ) : error ? (
                                <ErrorTierState
                                    error={error}
                                    onRefresh={fetchNodeTiers}
                                />
                            ) : sortedTiers.length > 0 ? (
                                viewMode === 'grid' ? (
                                    <NodeTierGrid
                                        tiers={sortedTiers}
                                        // isPurchasing={isPurchasing}
                                        selectedTierId={selectedTierId}
                                        onViewDetails={viewTierDetails}
                                        // onRent={handleRentButtonClick}
                                    />
                                ) : (
                                    <NodeTierTable
                                        tiers={sortedTiers}
                                        // isPurchasing={isPurchasing}
                                        selectedTierId={selectedTierId}
                                        onViewDetails={viewTierDetails}
                                        // onRent={handleRentButtonClick}
                                    />
                                )
                            ) : (
                                <EmptyTierState onRefresh={fetchNodeTiers} />
                            )}
                        </TabsContent>
                    ))}
                </Tabs>
            </div>

            {/* Tier Detail Dialog */}
            {selectedTierId && (
                <NodeTierDetailDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    tier={tier}
                    isLoading={isLoadingDetail}
                    error={errorDetail}
                    // isPurchasing={isPurchasing}
                    // onRent={handleDetailRentButtonClick}
                    selectedTierId={selectedTierId}
                />
            )}

            {/* API Selection Dialog */}
            {/* <ApiSelectDialog
                open={showApiSelectDialog}
                onOpenChange={setShowApiSelectDialog}
                apis={filteredApis}
                isLoading={isLoadingApis}
                selectedApiId={selectedApiId}
                setSelectedApiId={setSelectedApiId}
                isPurchasing={isPurchasing}
                onContinue={handleApiSelectionContinue}
            /> */}
        </div>
    );
}
