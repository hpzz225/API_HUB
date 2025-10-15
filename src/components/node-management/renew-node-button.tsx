'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RefreshCw, Calendar } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useRenewNode } from '@/hooks/use-node';
import { useToast } from '@/hooks/use-toast';
import type { NodeSchemaType } from '@/validation/nodetierSchema';
import { getExpirationStatus } from '@/lib/utils';

interface RenewNodeButtonProps {
    node: NodeSchemaType;
    variant?: 'default' | 'outline' | 'secondary';
    size?: 'sm' | 'default' | 'lg';
    showIcon?: boolean;
}

export function RenewNodeButton({
    node,
    variant = 'default',
    size = 'sm',
    showIcon = true,
}: RenewNodeButtonProps) {
    const [isRenewDialogOpen, setIsRenewDialogOpen] = useState(false);
    const [selectedInterval, setSelectedInterval] = useState('monthly');
    const renewNode = useRenewNode();
    const { toast } = useToast();

    const { status, message } = getExpirationStatus(node.outdateAt);

    const handleRenew = async () => {
        try {
            localStorage.setItem('paymentSource', 'client');
            await renewNode.mutateAsync({
                nodeId: node.id,
                tierId: node.nodeTierId,
                interval: selectedInterval,
            });
            toast({
                title: 'Success',
                description:
                    'Node renewal initiated. You will be redirected to complete the payment.',
                variant: 'default',
            });
            setIsRenewDialogOpen(false);
        } catch (error) {
            console.error('Failed to renew node:', error);
            toast({
                title: 'Error',
                description:
                    'Failed to renew node. Please try again or contact support.',
                variant: 'destructive',
            });
        }
    };

    return (
        <>
            <Button
                variant={variant}
                size={size}
                onClick={() => setIsRenewDialogOpen(true)}
                disabled={renewNode.isPending}
                className={
                    status === 'expired'
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : status === 'near-expiration'
                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                }
            >
                {renewNode.isPending ? (
                    <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                    </>
                ) : (
                    <>
                        {showIcon && <Calendar className="w-4 h-4 mr-2" />}
                        Renew Node
                    </>
                )}
            </Button>

            <Dialog
                open={isRenewDialogOpen}
                onOpenChange={setIsRenewDialogOpen}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-blue-500" />
                            Renew Node: {node.name}
                        </DialogTitle>
                        <DialogDescription className="pt-2">
                            <div className="space-y-3">
                                <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                                    <p className="text-sm text-blue-800">
                                        <strong>Current Status:</strong>{' '}
                                        {message}
                                    </p>
                                </div>

                                <p className="text-sm">
                                    Renewing this node will extend its
                                    expiration date and ensure continued service
                                    availability.
                                </p>

                                <ul className="list-disc pl-5 space-y-1 text-sm">
                                    <li>Extend the node's expiration date</li>
                                    <li>Maintain all current configurations</li>
                                    <li>Ensure uninterrupted service</li>
                                    <li>
                                        Start a new billing period for the
                                        selected interval
                                    </li>
                                </ul>

                                <div className="mt-4">
                                    <label className="text-sm font-medium">
                                        Billing Interval
                                    </label>
                                    <Select
                                        value={selectedInterval}
                                        onValueChange={setSelectedInterval}
                                    >
                                        <SelectTrigger className="mt-2">
                                            <SelectValue placeholder="Select billing interval" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="monthly">
                                                Monthly
                                            </SelectItem>
                                            <SelectItem value="yearly">
                                                Quarterly
                                            </SelectItem>
                                            <SelectItem value="yearly">
                                                Annual
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="flex space-x-2 justify-end">
                        <Button
                            variant="outline"
                            onClick={() => setIsRenewDialogOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="default"
                            onClick={handleRenew}
                            disabled={renewNode.isPending}
                            className="bg-blue-600 hover:bg-blue-700"
                        >
                            {renewNode.isPending ? (
                                <>
                                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                'Confirm Renewal'
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
