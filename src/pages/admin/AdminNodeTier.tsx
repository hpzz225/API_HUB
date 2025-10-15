/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { NodeTierList } from '@/components/admin/NodeTierList';
import type { NodeTierSchemaType } from '@/validation/nodetierSchema';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';

// Import store from your auth setup
import { store } from '@/store/store'; // Adjust this import based on your actual store location

// Define a type for the history tier configuration
interface TierConfiguration {
    applyFrom: string;
    tiers: NodeTierSchemaType[];
    notes: string;
    id: string;
    updatedAt: string;
    isDeleted: boolean;
    createdAt: string;
}

export default function AdminNodeTier() {
    const [currentTiers, setCurrentTiers] = useState<
        NodeTierSchemaType[] | null
    >(null);
    const [historyConfigurations, setHistoryConfigurations] = useState<
        TierConfiguration[] | null
    >(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showSaveDialog, setShowSaveDialog] = useState(false);
    const [applyFrom, setApplyFrom] = useState<string>(
        new Date().toISOString().split('T')[0]
    );
    const [note, setNote] = useState<string>('');
    const [tiersToSave, setTiersToSave] = useState<NodeTierSchemaType[]>([]);

    // Get auth token from store
    const getAuthToken = useCallback(() => {
        const token = store.getState().auth.token;
        if (!token) {
            throw new Error(
                'Authentication token not found. Please log in again.'
            );
        }
        return token;
    }, []);

    // Handle authentication errors
    const handleAuthError = useCallback(() => {
        // Instead of using Next.js router, use window.location for navigation
        window.location.href = '/login';
    }, []);

    // Fetch current tiers from API
    const fetchCurrentTiers = useCallback(async () => {
        try {
            const token = getAuthToken();
            const response = await fetch(
                'https://apihub-official.duckdns.org/api/node-tiers/current-configs',
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error(
                        'Your session has expired. Please log in again.'
                    );
                }
                throw new Error(
                    `Failed to fetch current tiers: ${response.statusText}`
                );
            }

            const responseText = await response.text();
            console.log('Raw current tiers response:', responseText);

            let data;
            try {
                data = JSON.parse(responseText);
                console.log('Parsed current tiers data:', data);
            } catch (e) {
                console.error('Error parsing current tiers response:', e);
                throw new Error('Invalid response format from API');
            }

            return data.data || [];
        } catch (err: any) {
            console.error('Error fetching current tiers:', err);
            if (err.message.includes('session has expired')) {
                handleAuthError();
            }
            throw err;
        }
    }, [getAuthToken, handleAuthError]);

    // Fetch history tiers from API
    const fetchHistoryTiers = useCallback(async () => {
        try {
            const token = getAuthToken();
            const response = await fetch(
                'https://apihub-official.duckdns.org/api/node-tiers/history',
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error(
                        'Your session has expired. Please log in again.'
                    );
                }
                throw new Error(
                    `Failed to fetch history tiers: ${response.statusText}`
                );
            }

            const responseText = await response.text();
            console.log('Raw history tiers response:', responseText);

            let data;
            try {
                data = JSON.parse(responseText);
                console.log('Parsed history tiers data:', data);
            } catch (e) {
                console.error('Error parsing history tiers response:', e);
                throw new Error('Invalid response format from API');
            }

            // Return the entire array of configurations
            if (data.success && Array.isArray(data.data)) {
                return data.data;
            }

            return [];
        } catch (err: any) {
            console.error('Error fetching history tiers:', err);
            if (err.message.includes('session has expired')) {
                handleAuthError();
            }
            throw err;
        }
    }, [getAuthToken, handleAuthError]);

    // Update tiers via API - updated to match the response structure
    const updateNodeTiers = useCallback(
        async (
            tiers: NodeTierSchemaType[],
            applyFromDate: string,
            noteText: string
        ): Promise<boolean> => {
            try {
                const token = getAuthToken();

                // Transform tiers to match the structure in the response
                const transformedTiers = tiers.map((tier) => {
                    // Ensure we have the required fields in the correct format
                    return {
                        id: tier.id || '', // Include ID if available
                        name: tier.name,
                        tierValue: tier.tierValue,
                        prices: tier.prices.map((price) => ({
                            interval: price.interval,
                            amount: price.amount,
                        })),
                        forProvider: tier.forProvider,
                        description: tier.description,
                        requestsCpu: tier.requestsCpu,
                        requestsMemory: tier.requestsMemory,
                        limitsCpu: tier.limitsCpu,
                        limitsMemory: tier.limitsMemory,
                        maxPod: String(tier.maxPod),
                    };
                });

                // Create request payload matching the response structure
                const payload = {
                    applyFrom: `${applyFromDate}T00:00:00Z`,
                    tiers: transformedTiers,
                    notes: noteText || 'Updated tier configuration',
                };

                console.log(
                    'Sending API request:',
                    JSON.stringify(payload, null, 2)
                );

                const response = await fetch(
                    'https://apihub-official.duckdns.org/api/node-tiers/tier-configs',
                    {
                        method: 'POST',
                        headers: {
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'application/json',
                            Accept: 'application/json',
                        },
                        body: JSON.stringify(payload),
                    }
                );

                // Log the raw response for debugging
                const responseText = await response.text();
                console.log('Raw API response:', responseText);

                if (!response.ok) {
                    if (response.status === 401) {
                        throw new Error(
                            'Your session has expired. Please log in again.'
                        );
                    }

                    throw new Error(
                        `Failed to update tiers: ${response.statusText}. Response: ${responseText}`
                    );
                }

                // Parse the response if it's JSON
                let data;
                try {
                    data = JSON.parse(responseText);
                } catch (e) {
                    console.warn('Could not parse response as JSON:', e);
                    // If we can't parse as JSON, assume success if the response was OK
                    return true;
                }

                return data.success || true;
            } catch (err: any) {
                console.error('Error updating tiers:', err);
                if (err.message.includes('session has expired')) {
                    handleAuthError();
                }
                throw err;
            }
        },
        [getAuthToken, handleAuthError]
    );

    // Load data on component mount
    useEffect(() => {
        const loadTiers = async () => {
            try {
                setLoading(true);
                setError(null);

                // Fetch both current and history tiers in parallel
                const [currentData, historyData] = await Promise.all([
                    fetchCurrentTiers(),
                    fetchHistoryTiers(),
                ]);

                console.log('Current Tiers Data:', currentData);
                console.log('History Tiers Data:', historyData);

                // Ensure data is in the expected format
                if (!Array.isArray(currentData)) {
                    console.error(
                        'Current tiers data is not an array:',
                        currentData
                    );
                    setCurrentTiers([]);
                } else {
                    setCurrentTiers(currentData);
                }

                if (!Array.isArray(historyData)) {
                    console.error(
                        'History tiers data is not an array:',
                        historyData
                    );
                    setHistoryConfigurations([]);
                } else {
                    setHistoryConfigurations(historyData);
                }
            } catch (err: any) {
                console.error('Error in loadTiers:', err);
                setError(
                    err.message ||
                        'Failed to load node tiers. Please try again.'
                );
                // Set empty arrays to prevent null reference errors
                setCurrentTiers([]);
                setHistoryConfigurations([]);
            } finally {
                setLoading(false);
            }
        };

        loadTiers();
    }, [fetchCurrentTiers, fetchHistoryTiers]);

    // Handle initiating save process
    const handleInitiateSave = (updatedTiers: NodeTierSchemaType[]) => {
        // Validate that all tiers have prices
        const tiersWithoutPrices = updatedTiers.filter(
            (tier) =>
                !tier.prices ||
                !tier.prices.length ||
                !tier.prices.some((p) => p.interval === 'Monthly')
        );

        if (tiersWithoutPrices.length > 0) {
            const tierNames = tiersWithoutPrices.map((t) => t.name).join(', ');
            toast({
                title: 'Missing Prices',
                description: `The following tiers are missing monthly prices: ${tierNames}`,
                variant: 'destructive',
            });
            return;
        }

        // Log all tier prices for debugging
        updatedTiers.forEach((tier) => {
            console.log(
                `Tier ${tier.name} prices:`,
                JSON.stringify(tier.prices)
            );
        });

        setTiersToSave(updatedTiers);
        setShowSaveDialog(true);
    };

    // Handle saving tiers
    const handleSaveTiers = async () => {
        try {
            setLoading(true);

            // Log the tiers being saved
            console.log(
                'Tiers being saved:',
                JSON.stringify(
                    tiersToSave.map((t) => ({
                        name: t.name,
                        prices: t.prices,
                    }))
                )
            );

            const success = await updateNodeTiers(tiersToSave, applyFrom, note);

            if (success) {
                setCurrentTiers(tiersToSave);
                setShowSaveDialog(false);
                toast({
                    title: 'Success',
                    description: 'Node tiers updated successfully',
                });

                // Refresh data after successful update
                const [currentData, historyData] = await Promise.all([
                    fetchCurrentTiers(),
                    fetchHistoryTiers(),
                ]);
                setCurrentTiers(currentData);
                setHistoryConfigurations(historyData);
            } else {
                throw new Error('Failed to update tiers');
            }
        } catch (err: any) {
            console.error('Error saving tiers:', err);
            toast({
                title: 'Error',
                description: err.message || 'Failed to update node tiers',
                variant: 'destructive',
            });
        } finally {
            setLoading(false);
        }
    };

    // Loading state
    if (loading && (!currentTiers || !historyConfigurations)) {
        return (
            <div className="space-y-6">
                <div className="h-8 w-64 bg-muted rounded animate-pulse" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array(3)
                        .fill(0)
                        .map((_, i) => (
                            <Card key={i}>
                                <CardContent className="p-6">
                                    <div className="space-y-4">
                                        <Skeleton className="h-6 w-3/4" />
                                        <Skeleton className="h-4 w-1/2" />
                                        <div className="space-y-2">
                                            <Skeleton className="h-4 w-full" />
                                            <Skeleton className="h-4 w-full" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                </div>
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="p-6 text-center">
                <div className="text-red-500 mb-4">{error}</div>
                <Button onClick={() => window.location.reload()}>Retry</Button>
            </div>
        );
    }

    // Render component with data
    return currentTiers && historyConfigurations ? (
        <div className="space-y-6">
            <div className="space-y-4">
                <h2 className="text-2xl font-bold">Node Tier Configuration</h2>
            </div>
            <NodeTierList
                currentTiers={currentTiers}
                historyConfigurations={historyConfigurations}
                onSaveTiers={handleInitiateSave}
            />

            {/* Save Dialog */}
            <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Apply Date</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="applyFrom">Apply From Date</Label>
                            <Input
                                id="applyFrom"
                                type="date"
                                value={applyFrom}
                                onChange={(e) => setApplyFrom(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="note">Note</Label>
                            <Input
                                id="note"
                                placeholder="Enter a note about this update"
                                value={note}
                                onChange={(e) => setNote(e.target.value)}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setShowSaveDialog(false)}
                        >
                            Cancel
                        </Button>
                        <Button onClick={handleSaveTiers} disabled={loading}>
                            {loading ? 'Saving...' : 'Apply Changes'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    ) : null;
}
