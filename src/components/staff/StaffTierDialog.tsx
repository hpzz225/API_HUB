/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import { useEffect, useState } from 'react';
import { Check, AlertCircle, Server } from 'lucide-react';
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
import { Skeleton } from '@/components/ui/skeleton';
import type { ApiSchemaType } from '@/validation/apiSchema';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { store } from '@/store/store'; // Assuming this is where your Redux store is exported

interface NodeTierDialogProps {
    isOpen: boolean;
    onClose: () => void;
    api: ApiSchemaType | null;
    onSelectTier?: (tierId: string, tierName: string, interval: string) => void;
}

// Define the NodeTier type to match the actual API response
interface NodeTierPrice {
    amount: number;
    interval: string;
}

interface NodeTier {
    id: string;
    name: string;
    description: string;
    requestsCpu: string;
    limitsCpu: string;
    requestsMemory: string;
    limitsMemory: string;
    maxPod: string | number;
    forProvider: boolean;
    tierValue: number;
    prices: NodeTierPrice[];
}

// Helper function to format price in Vietnamese Dong (VND)
function formatPrice(amount: number): string {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

// Helper function to get authentication token
const getAuthToken = () => {
    const token = store.getState().auth.token;
    if (!token) {
        throw new Error('Authentication token not found. Please log in again.');
    }
    return token;
};

// Define the schema for environment variables
const envSchema = z.object({
    key1: z.string().optional(),
    value1: z.string().optional(),
    key2: z.string().optional(),
    value2: z.string().optional(),
    key3: z.string().optional(),
    value3: z.string().optional(),
});

type EnvFormValues = z.infer<typeof envSchema>;

export function NodeTierDialog({
    isOpen,
    onClose,
    api,
    onSelectTier,
}: NodeTierDialogProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [isDeploying, setIsDeploying] = useState(false);
    const [nodeTiers, setNodeTiers] = useState<NodeTier[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [selectedTier, setSelectedTier] = useState<string | null>(null);
    const [selectedInterval, setSelectedInterval] = useState<
        'Monthly' | 'Quarterly' | 'Annual'
    >('Monthly');
    const [showEnvForm, setShowEnvForm] = useState(false);
    const { toast } = useToast();

    // Initialize form
    const form = useForm<EnvFormValues>({
        resolver: zodResolver(envSchema),
        defaultValues: {
            key1: '',
            value1: '',
            key2: '',
            value2: '',
            key3: '',
            value3: '',
        },
    });

    // Fetch node tiers on component mount
    useEffect(() => {
        if (!isOpen) return;

        const fetchNodeTiers = async () => {
            setIsLoading(true);
            setError(null);
            try {
                // Get authentication token
                const token = getAuthToken();

                // Fetch real data from the API
                const response = await fetch(
                    'https://apihub-official.duckdns.org/api/node-tiers/current-configs',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (response.status === 401) {
                    throw new Error(
                        'Your session has expired. Please log in again.'
                    );
                }

                if (!response.ok) {
                    throw new Error(
                        `API request failed with status ${response.status}`
                    );
                }

                const data = await response.json();
                console.log('Node Tiers Data:', data.data);

                // Filter out provider tiers
                const tiersData = data.data || [];
                const filteredTiers = tiersData.filter(
                    (tier: NodeTier) => !tier.forProvider
                );

                setNodeTiers(filteredTiers);
            } catch (err) {
                console.error('Failed to fetch node tiers:', err);
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Failed to load node tiers. Please try again.'
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchNodeTiers();

        // Reset state when dialog opens
        setSelectedTier(null);
        setSelectedInterval('Monthly');
        setShowEnvForm(false);
        form.reset();
    }, [isOpen, form]);

    const handleDeploy = async () => {
        if (!selectedTier) {
            toast({
                title: 'No tier selected',
                description: 'Please select a node tier to continue.',
                variant: 'destructive',
            });
            return;
        }

        if (!api) {
            toast({
                title: 'No API selected',
                description: 'Please select an API to continue.',
                variant: 'destructive',
            });
            return;
        }

        // If showing env form, collect the values
        let envList = {};

        if (showEnvForm) {
            const values = form.getValues();

            // Only add non-empty key-value pairs
            if (values.key1 && values.value1) {
                envList = { ...envList, [values.key1]: values.value1 };
            }

            if (values.key2 && values.value2) {
                envList = { ...envList, [values.key2]: values.value2 };
            }

            if (values.key3 && values.value3) {
                envList = { ...envList, [values.key3]: values.value3 };
            }
        }

        setIsDeploying(true);

        // Declare response variable outside the try/catch block
        let response: Response | undefined;

        try {
            // Get authentication token
            const token = getAuthToken();

            // Prepare the payload
            const payload = {
                tierId: selectedTier,
                apiId: api.id,
                envList: Object.keys(envList).length > 0 ? envList : undefined,
            };

            console.log('Deploying with payload:', payload);

            // Send the POST request
            response = await fetch(
                'https://apihub-official.duckdns.org/api/k8s/deploy/test',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(payload),
                }
            );

            if (response.status === 401) {
                throw new Error(
                    'Your session has expired. Please log in again.'
                );
            }

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(
                    errorData.message ||
                        `Deployment failed with status ${response.status}`
                );
            }

            const data = await response.json();
            console.log('Deployment response:', data);

            // Show success message
            toast({
                title: 'Deployment Initiated',
                description: `API ${api.name} is being deployed for testing.`,
            });

            // If onSelectTier callback is provided, call it with the selected tier
            const selectedTierObj = nodeTiers.find(
                (tier) => tier.id === selectedTier
            );
            if (onSelectTier && selectedTierObj) {
                onSelectTier(
                    selectedTier,
                    selectedTierObj.name,
                    selectedInterval
                );
            }

            // Close the dialog
            onClose();
        } catch (err) {
            console.error('Deployment failed:', err);

            // Check if response exists and log more details
            if (response) {
                console.log(`Response status: ${response.status}`);
                console.log(`Response status text: ${response.statusText}`);

                // Log the token for debugging
                const token = getAuthToken();
                console.log('Authentication token:', token);

                // Try to get more details from the response
                response
                    .text()
                    .then((text) => {
                        try {
                            const errorData = JSON.parse(text);
                            console.log('Error response data:', errorData);
                        } catch (e) {
                            console.log('Raw error response:', text);
                        }
                    })
                    .catch((e) => {
                        console.log('Could not parse response body:', e);
                    });
            }

            toast({
                title: 'Deployment Failed',
                description:
                    err instanceof Error
                        ? err.message
                        : 'An unknown error occurred',
                variant: 'destructive',
            });

            // If authentication error, you might want to redirect to login
            if (
                err instanceof Error &&
                err.message.includes('session has expired')
            ) {
                // Redirect to login or trigger auth flow
                // window.location.href = "/login";
            }
        } finally {
            setIsDeploying(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-3xl">
                <DialogHeader>
                    <DialogTitle>Test API: {api?.name}</DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">
                            Select node tier for testing
                        </h2>
                        <p className="text-muted-foreground">
                            Choose a node tier similar to the client that you
                            think would be suitable for the API service.
                            Different tiers offer different levels of resources.
                        </p>
                    </div>

                    {isLoading ? (
                        <div className="space-y-4">
                            <Skeleton className="h-12 w-full" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Skeleton className="h-64 w-full" />
                                <Skeleton className="h-64 w-full" />
                            </div>
                        </div>
                    ) : error ? (
                        <div className="text-center py-8">
                            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
                            <h3 className="text-lg font-medium mb-2">
                                Failed to load node tiers
                            </h3>
                            <p className="text-muted-foreground mb-4">
                                {error}
                            </p>
                            <Button onClick={() => window.location.reload()}>
                                Try Again
                            </Button>
                        </div>
                    ) : (
                        <>
                            <Tabs
                                defaultValue="Monthly"
                                onValueChange={(value) =>
                                    setSelectedInterval(
                                        value as
                                            | 'Monthly'
                                            | 'Quarterly'
                                            | 'Annual'
                                    )
                                }
                            >
                                <TabsList className="grid grid-cols-3 mb-4">
                                    <TabsTrigger value="Monthly">
                                        Monthly
                                    </TabsTrigger>
                                    <TabsTrigger value="Quarterly">
                                        Quarterly
                                    </TabsTrigger>
                                    <TabsTrigger value="Annual">
                                        Annual
                                    </TabsTrigger>
                                </TabsList>

                                {['Monthly', 'Quarterly', 'Annual'].map(
                                    (interval) => (
                                        <TabsContent
                                            key={interval}
                                            value={interval}
                                            className="mt-0"
                                        >
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {nodeTiers.map((tier) => {
                                                    // Find the price for the current interval
                                                    const price =
                                                        tier.prices?.find(
                                                            (p) =>
                                                                p.interval ===
                                                                interval
                                                        );

                                                    return (
                                                        <Card
                                                            key={tier.id}
                                                            className={`cursor-pointer transition-all ${
                                                                selectedTier ===
                                                                tier.id
                                                                    ? 'border-primary ring-2 ring-primary/20'
                                                                    : ''
                                                            }`}
                                                            onClick={() =>
                                                                setSelectedTier(
                                                                    tier.id
                                                                )
                                                            }
                                                        >
                                                            <CardHeader>
                                                                <div className="flex justify-between items-center">
                                                                    <CardTitle>
                                                                        {tier.name ||
                                                                            'Unnamed Tier'}
                                                                    </CardTitle>
                                                                    {selectedTier ===
                                                                        tier.id && (
                                                                        <Check className="h-5 w-5 text-primary" />
                                                                    )}
                                                                </div>
                                                                <CardDescription>
                                                                    {tier.description ||
                                                                        'No description available'}
                                                                </CardDescription>
                                                            </CardHeader>
                                                            <CardContent>
                                                                <div className="mb-4">
                                                                    <span className="text-3xl font-bold">
                                                                        {price
                                                                            ? formatPrice(
                                                                                  price.amount
                                                                              )
                                                                            : 'N/A'}
                                                                    </span>
                                                                    <span className="text-muted-foreground">
                                                                        /
                                                                        {interval.toLowerCase()}
                                                                    </span>
                                                                </div>
                                                                <div className="space-y-2">
                                                                    <div className="flex justify-between">
                                                                        <span className="text-sm">
                                                                            CPU
                                                                        </span>
                                                                        <Badge variant="outline">
                                                                            {tier.requestsCpu ||
                                                                                'N/A'}{' '}
                                                                            -{' '}
                                                                            {tier.limitsCpu ||
                                                                                'N/A'}
                                                                        </Badge>
                                                                    </div>
                                                                    <div className="flex justify-between">
                                                                        <span className="text-sm">
                                                                            Memory
                                                                        </span>
                                                                        <Badge variant="outline">
                                                                            {tier.requestsMemory ||
                                                                                'N/A'}{' '}
                                                                            -{' '}
                                                                            {tier.limitsMemory ||
                                                                                'N/A'}
                                                                        </Badge>
                                                                    </div>
                                                                    <div className="flex justify-between">
                                                                        <span className="text-sm">
                                                                            Max
                                                                            Pods
                                                                        </span>
                                                                        <Badge variant="outline">
                                                                            {tier.maxPod ||
                                                                                'N/A'}
                                                                        </Badge>
                                                                    </div>
                                                                </div>
                                                            </CardContent>
                                                        </Card>
                                                    );
                                                })}
                                            </div>
                                        </TabsContent>
                                    )
                                )}
                            </Tabs>

                            <div className="flex justify-end gap-3">
                                <Button variant="outline" onClick={onClose}>
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleDeploy}
                                    disabled={!selectedTier || isDeploying}
                                >
                                    {isDeploying ? (
                                        <>
                                            <Server className="mr-2 h-4 w-4 animate-spin" />
                                            Deploying...
                                        </>
                                    ) : (
                                        'Deploy'
                                    )}
                                </Button>
                            </div>
                        </>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
