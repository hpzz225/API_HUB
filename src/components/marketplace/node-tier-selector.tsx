'use client';

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Server, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { apiConfig } from '@/services/apiConfig';
import { Skeleton } from '@/components/ui/skeleton';
import { formatPrice } from '@/lib/utils';
import type { NodeTierSchemaType } from '@/validation/nodetierSchema';
import { useAuth } from '@/hooks/use-auth';

interface NodeTierSelectionProps {
    apiId: string;
    onClose?: () => void;
}

export function NodeTierSelection({ apiId, onClose }: NodeTierSelectionProps) {
    const navigate = useNavigate();
    const { state } = useAuth();
    const { isAuthenticated } = state;
    const [isLoading, setIsLoading] = useState(false);
    const [nodeTiers, setNodeTiers] = useState<NodeTierSchemaType[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [selectedTier, setSelectedTier] = useState<string | null>(null);
    const [selectedInterval, setSelectedInterval] = useState<
        'Monthly' | 'Quarterly' | 'Annual'
    >('Monthly');
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const { toast } = useToast();

    // Fetch node tiers on component mount
    useEffect(() => {
        const fetchNodeTiers = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await apiConfig.getCurrentNodeTiers();
                // Filter out provider tiers for regular users
                // You might want to adjust this logic based on user role
                const filteredTiers = response.payload.data.filter(
                    (tier) => !tier.forProvider
                );

                setNodeTiers(filteredTiers);
            } catch (err) {
                console.error('Failed to fetch node tiers:', err);
                setError('Failed to load node tiers. Please try again.');
            } finally {
                setIsLoading(false);
            }
        };

        fetchNodeTiers();
    }, []);

    const handleCheckout = async () => {
        if (!selectedTier) {
            toast({
                title: 'No tier selected',
                description: 'Please select a node tier to continue.',
                variant: 'destructive',
            });
            return;
        }

        // Check if user is authenticated
        if (!isAuthenticated) {
            // Save the current path to redirect back after login
            navigate('/signin', {
                state: { redirect: window.location.pathname },
            });
            return;
        }

        setIsCheckingOut(true);
        try {
            const response = await apiConfig.createCheckoutSession(
                selectedTier,
                apiId,
                selectedInterval
            );
            localStorage.setItem('paymentSource', 'client');

            // Redirect to Stripe checkout
            if (response.payload?.data) {
                window.location.href = response.payload.data;
            } else {
                throw new Error('No checkout URL returned');
            }
        } catch (err) {
            console.error('Checkout failed:', err);
            toast({
                title: 'Checkout Failed',
                description:
                    'There was a problem initiating checkout. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsCheckingOut(false);
        }
    };

    if (isLoading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Skeleton className="h-64 w-full" />
                    <Skeleton className="h-64 w-full" />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-8">
                <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">
                    Failed to load node tiers
                </h3>
                <p className="text-muted-foreground mb-4">{error}</p>
                <Button onClick={() => window.location.reload()}>
                    Try Again
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold mb-2">Select Node Tier</h2>
                <p className="text-muted-foreground">
                    Choose a node tier that fits your needs. Different tiers
                    offer varying levels of resources.
                </p>
            </div>

            <Tabs
                defaultValue="Monthly"
                onValueChange={(value) =>
                    setSelectedInterval(
                        value as 'Monthly' | 'Quarterly' | 'Annual'
                    )
                }
            >
                <TabsList className="grid grid-cols-3 mb-4">
                    <TabsTrigger value="Monthly">Monthly</TabsTrigger>
                    <TabsTrigger value="Quarterly">Quarterly</TabsTrigger>
                    <TabsTrigger value="Annual">Annual</TabsTrigger>
                </TabsList>

                {['Monthly', 'Quarterly', 'Annual'].map((interval) => (
                    <TabsContent
                        key={interval}
                        value={interval}
                        className="mt-0"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {nodeTiers.map((tier) => {
                                const price = tier.prices.find(
                                    (p) => p.interval === interval
                                );
                                return (
                                    <Card
                                        key={tier.id}
                                        className={`cursor-pointer transition-all ${
                                            selectedTier === tier.id
                                                ? 'border-primary ring-2 ring-primary/20'
                                                : ''
                                        }`}
                                        onClick={() => setSelectedTier(tier.id)}
                                    >
                                        <CardHeader>
                                            <div className="flex justify-between items-center">
                                                <CardTitle>
                                                    {tier.name}
                                                </CardTitle>
                                                {selectedTier === tier.id && (
                                                    <Check className="h-5 w-5 text-primary" />
                                                )}
                                            </div>
                                            <CardDescription>
                                                {tier.description}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="mb-4">
                                                <span className="text-3xl font-bold">
                                                    {formatPrice(
                                                        price?.amount || 0
                                                    )}
                                                </span>
                                                <span className="text-muted-foreground">
                                                    /{interval.toLowerCase()}
                                                </span>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex justify-between">
                                                    <span className="text-sm">
                                                        CPU
                                                    </span>
                                                    <Badge variant="outline">
                                                        {tier.requestsCpu} -{' '}
                                                        {tier.limitsCpu}
                                                    </Badge>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm">
                                                        Memory
                                                    </span>
                                                    <Badge variant="outline">
                                                        {tier.requestsMemory} -{' '}
                                                        {tier.limitsMemory}
                                                    </Badge>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm">
                                                        Max Pods
                                                    </span>
                                                    <Badge variant="outline">
                                                        {tier.maxPod}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </TabsContent>
                ))}
            </Tabs>

            <div className="flex justify-end gap-3">
                {onClose && (
                    <Button variant="outline" onClick={onClose}>
                        Cancel
                    </Button>
                )}
                <Button
                    onClick={handleCheckout}
                    disabled={!selectedTier || isCheckingOut}
                >
                    {isCheckingOut ? (
                        <>
                            <Server className="mr-2 h-4 w-4 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        <>
                            <Server className="mr-2 h-4 w-4" />
                            Rent Node
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}
