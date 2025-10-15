import { useEffect, useState } from 'react';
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
import { NodeTierSchemaType } from '@/validation/nodetierSchema';

interface ProviderNodeTierSelectionProps {
    apiId: string;
    onClose?: () => void;
    onSuccess?: () => void;
}

export function ProviderNodeTierSelection({
    apiId,
    onClose,
    onSuccess,
}: ProviderNodeTierSelectionProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [nodeTiers, setNodeTiers] = useState<NodeTierSchemaType[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [selectedTier, setSelectedTier] = useState<string | null>(null);
    const [selectedInterval, setSelectedInterval] = useState<
        'Monthly' | 'Quarterly' | 'Annual'
    >('Monthly');
    const [isProcessing, setIsProcessing] = useState(false);
    const { toast } = useToast();

    // Fetch node tiers on component mount
    useEffect(() => {
        const fetchNodeTiers = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await apiConfig.getCurrentNodeTiers();
                // Filter for provider tiers only
                const providerTiers = response.payload.data.filter(
                    (tier) => tier.forProvider === true
                );

                setNodeTiers(providerTiers);

                // Auto-select the first tier if available
                if (providerTiers.length > 0) {
                    setSelectedTier(providerTiers[0].id);
                }
            } catch (err) {
                console.error('Failed to fetch provider node tiers:', err);
                setError(
                    'Failed to load provider node tiers. Please try again.'
                );
            } finally {
                setIsLoading(false);
            }
        };

        fetchNodeTiers();
    }, []);

    const handleAddDemoNode = async () => {
        if (!selectedTier) {
            toast({
                title: 'No tier selected',
                description: 'Please select a node tier to continue.',
                variant: 'destructive',
            });
            return;
        }

        setIsProcessing(true);
        try {
            const response = await apiConfig.addDemoNode(
                apiId,
                selectedTier,
                selectedInterval
            );
            localStorage.setItem('paymentSource', 'provider');
            console.log('1');

            if (response.payload && response.payload.data) {
                localStorage.setItem('paymentSource', 'provider');
                console.log('2');

                window.location.href = response.payload.data;
            }
            if (onSuccess) {
                onSuccess();
            }

            if (onClose) {
                onClose();
            }
        } catch (err) {
            console.error('Failed to add demo node:', err);
            toast({
                title: 'Failed to Add Demo Node',
                description:
                    'There was a problem adding your demo node. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsProcessing(false);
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
                    Failed to load provider tiers
                </h3>
                <p className="text-muted-foreground mb-4">{error}</p>
                <Button onClick={() => window.location.reload()}>
                    Try Again
                </Button>
            </div>
        );
    }

    if (nodeTiers.length === 0) {
        return (
            <div className="text-center py-8">
                <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">
                    No Provider Tiers Available
                </h3>
                <p className="text-muted-foreground mb-4">
                    There are no provider tiers configured in the system. Please
                    contact an administrator.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold mb-2">
                    Select Demo Node Tier
                </h2>
                <p className="text-muted-foreground">
                    Choose a provider tier for your demo node. This will allow
                    users to test your API.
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
                    onClick={handleAddDemoNode}
                    disabled={!selectedTier || isProcessing}
                >
                    {isProcessing ? (
                        <>
                            <Server className="mr-2 h-4 w-4 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        <>
                            <Server className="mr-2 h-4 w-4" />
                            Add Demo Node
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}
