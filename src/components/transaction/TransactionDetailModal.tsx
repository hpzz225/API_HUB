import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    CreditCard,
    Calendar,
    Clock,
    DollarSign,
    FileText,
    User,
    Server,
    ExternalLink,
    Copy,
    Check,
} from 'lucide-react';
import { Transaction } from '@/hooks/use-transaction-api';

interface TransactionDetailsProps {
    transaction: Transaction;
    open: boolean;
    onClose: () => void;
}

export function TransactionDetails({
    transaction,
    open,
    onClose,
}: TransactionDetailsProps) {
    const [copied, setCopied] = useState<Record<string, boolean>>({});

    const handleCopy = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopied({ ...copied, [field]: true });
        setTimeout(
            () => setCopied((prev) => ({ ...prev, [field]: false })),
            2000
        );
    };

    function formatCurrency(amount: number): string {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    }

    function formatDate(dateString: string, includeTime = false): string {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            ...(includeTime && { hour: '2-digit', minute: '2-digit' }),
        }).format(date);
    }

    return (
        <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
            <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        Transaction Details
                    </DialogTitle>
                    <DialogDescription>
                        Detailed information about this transaction
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-sm font-medium leading-none">
                                Transaction ID
                            </p>
                            <div className="flex items-center gap-1">
                                <p className="text-sm text-muted-foreground font-mono">
                                    {transaction.id}
                                </p>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={() =>
                                        handleCopy(transaction.id, 'id')
                                    }
                                >
                                    {copied['id'] ? (
                                        <Check className="h-3 w-3" />
                                    ) : (
                                        <Copy className="h-3 w-3" />
                                    )}
                                </Button>
                            </div>
                        </div>
                        <Badge
                            className={
                                transaction.state.toLowerCase() === 'failed'
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-green-100 text-green-800'
                            }
                        >
                            {transaction.state}
                        </Badge>
                    </div>

                    <Separator />

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <p className="text-sm font-medium leading-none flex items-center gap-1">
                                <DollarSign className="h-3.5 w-3.5" />
                                Amount
                            </p>
                            <p className="text-sm font-semibold">
                                {formatCurrency(transaction.transactionAmount)}
                            </p>
                        </div>

                        <div className="space-y-1">
                            <p className="text-sm font-medium leading-none flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" />
                                Date
                            </p>
                            <p className="text-sm">
                                {formatDate(transaction.createdAt, true)}
                            </p>
                        </div>

                        <div className="space-y-1">
                            <p className="text-sm font-medium leading-none flex items-center gap-1">
                                <FileText className="h-3.5 w-3.5" />
                                Type
                            </p>
                            <p className="text-sm">
                                <Badge variant="outline">
                                    {transaction.transactionType}
                                </Badge>
                            </p>
                        </div>

                        <div className="space-y-1">
                            <p className="text-sm font-medium leading-none flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" />
                                Last Updated
                            </p>
                            <p className="text-sm">
                                {formatDate(transaction.updatedAt)}
                            </p>
                        </div>
                    </div>

                    <Separator />

                    <div className="space-y-2">
                        <p className="text-sm font-medium leading-none">
                            Description
                        </p>
                        <ScrollArea className="h-24 rounded-md border p-2">
                            <p className="text-sm whitespace-pre-wrap">
                                {transaction.description ||
                                    'No description available'}
                            </p>
                        </ScrollArea>
                    </div>

                    {transaction.notes && (
                        <div className="space-y-2">
                            <p className="text-sm font-medium leading-none">
                                Notes
                            </p>
                            <p className="text-sm p-2 rounded-md bg-muted">
                                {transaction.notes}
                            </p>
                        </div>
                    )}

                    {transaction.stripeSessionId && (
                        <div className="space-y-2">
                            <p className="text-sm font-medium leading-none flex items-center gap-1">
                                <CreditCard className="h-3.5 w-3.5" />
                                Stripe Session ID
                            </p>
                            <div className="flex items-center gap-1">
                                <p className="text-sm font-mono text-muted-foreground">
                                    {transaction.stripeSessionId}
                                </p>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6"
                                    onClick={() =>
                                        handleCopy(
                                            transaction.stripeSessionId!,
                                            'stripeSessionId'
                                        )
                                    }
                                >
                                    {copied['stripeSessionId'] ? (
                                        <Check className="h-3 w-3" />
                                    ) : (
                                        <Copy className="h-3 w-3" />
                                    )}
                                </Button>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <p className="text-sm font-medium leading-none flex items-center gap-1">
                                <User className="h-3.5 w-3.5" />
                                User ID
                            </p>
                            <p className="text-sm font-mono text-muted-foreground truncate">
                                {transaction.userId}
                            </p>
                        </div>

                        {transaction.nodeId && (
                            <div className="space-y-1">
                                <p className="text-sm font-medium leading-none flex items-center gap-1">
                                    <Server className="h-3.5 w-3.5" />
                                    Node ID
                                </p>
                                <p className="text-sm font-mono text-muted-foreground truncate">
                                    {transaction.nodeId}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>
                        Close
                    </Button>
                    {transaction.stripeSessionId && (
                        <Button
                            variant="outline"
                            className="gap-1"
                            onClick={() =>
                                window.open(
                                    `https://dashboard.stripe.com/test/payments/${transaction.stripeSessionId}`,
                                    '_blank'
                                )
                            }
                        >
                            <ExternalLink className="h-4 w-4" />
                            View in Stripe
                        </Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
