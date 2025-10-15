// import { Button } from '@/components/ui/button';
// import {
//     Dialog,
//     DialogContent,
//     DialogDescription,
//     DialogHeader,
//     DialogTitle,
//     DialogClose,
//     DialogFooter,
// } from '@/components/ui/dialog';
// import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
// import { Badge } from '@/components/ui/badge';
// import { Separator } from '@/components/ui/separator';
// import { AlertCircle, Info, Loader2, Server, Zap } from 'lucide-react';
// import type { NodeTierSchemaType } from '@/validation/nodetierSchema';
// import { formatPrice } from '@/lib/utils';

// interface NodeTierDetailDialogProps {
//     open: boolean;
//     onOpenChange: (open: boolean) => void;
//     tier: NodeTierSchemaType | null;
//     isLoading: boolean;
//     error: string | null;
//     isPurchasing: boolean;
//     onRent: (tier: NodeTierSchemaType) => void;
//     selectedTierId: string | null;
// }

// export function NodeTierDetailDialog({
//     open,
//     onOpenChange,
//     tier,
//     isLoading,
//     error,
//     isPurchasing,
//     onRent,
//     selectedTierId,
// }: NodeTierDetailDialogProps) {
//     return (
//         <Dialog open={open} onOpenChange={onOpenChange}>
//             <DialogContent className="sm:max-w-[600px]">
//                 {isLoading ? (
//                     <div className="flex flex-col items-center justify-center min-h-[200px] p-4">
//                         <Loader2 className="h-6 w-6 animate-spin" />
//                         <p className="text-sm text-muted-foreground mt-2">
//                             Loading...
//                         </p>
//                     </div>
//                 ) : error ? (
//                     <Alert variant="destructive">
//                         <AlertCircle className="h-4 w-4" />
//                         <AlertTitle>Error</AlertTitle>
//                         <AlertDescription>{error}</AlertDescription>
//                     </Alert>
//                 ) : tier ? (
//                     <>
//                         <DialogHeader>
//                             <DialogTitle className="flex items-center gap-2">
//                                 {tier.forProvider ? (
//                                     <>
//                                         <Server className="h-5 w-5 text-green-600" />
//                                         <span>{tier.name} - Provider Tier</span>
//                                     </>
//                                 ) : (
//                                     <>
//                                         <Server className="h-5 w-5 text-blue-600" />
//                                         <span>{tier.name} - Client Tier</span>
//                                     </>
//                                 )}
//                             </DialogTitle>
//                             <DialogDescription>
//                                 Detailed specifications and features of this
//                                 node tier
//                             </DialogDescription>
//                         </DialogHeader>
//                         <div className="py-4">
//                             <div className="flex justify-between items-center mb-4">
//                                 <div>
//                                     <p className="text-sm text-muted-foreground">
//                                         Monthly Price
//                                     </p>
//                                     <p className="text-2xl font-bold">
//                                         {formatPrice(tier.price)}
//                                     </p>
//                                 </div>
//                                 <Badge
//                                     variant="outline"
//                                     className={
//                                         tier.forProvider
//                                             ? 'bg-green-50 text-green-700 border-green-200'
//                                             : 'bg-blue-50 text-blue-700 border-blue-200'
//                                     }
//                                 >
//                                     {tier.forProvider ? 'Provider' : 'Client'}
//                                 </Badge>
//                             </div>
//                             <Separator className="my-4" />
//                             <div className="space-y-4">
//                                 <div>
//                                     <h4 className="font-medium mb-2">
//                                         Description
//                                     </h4>
//                                     <p className="text-sm text-muted-foreground">
//                                         {tier.description}
//                                     </p>
//                                 </div>
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                     <div className="border rounded-lg p-4">
//                                         <h4 className="font-medium mb-2 flex items-center gap-2">
//                                             <Server className="h-4 w-4 text-primary" />{' '}
//                                             Resource Allocation
//                                         </h4>
//                                         <ul className="space-y-2 text-sm">
//                                             <li className="flex justify-between">
//                                                 <span className="text-muted-foreground">
//                                                     CPU Requests:
//                                                 </span>
//                                                 <span className="font-medium">
//                                                     {tier.requestsCpu}
//                                                 </span>
//                                             </li>
//                                             <li className="flex justify-between">
//                                                 <span className="text-muted-foreground">
//                                                     CPU Limits:
//                                                 </span>
//                                                 <span className="font-medium">
//                                                     {tier.limitsCpu}
//                                                 </span>
//                                             </li>
//                                             <li className="flex justify-between">
//                                                 <span className="text-muted-foreground">
//                                                     Memory Requests:
//                                                 </span>
//                                                 <span className="font-medium">
//                                                     {tier.requestsMemory}
//                                                 </span>
//                                             </li>
//                                             <li className="flex justify-between">
//                                                 <span className="text-muted-foreground">
//                                                     Memory Limits:
//                                                 </span>
//                                                 <span className="font-medium">
//                                                     {tier.limitsMemory}
//                                                 </span>
//                                             </li>
//                                         </ul>
//                                     </div>
//                                     <div className="border rounded-lg p-4">
//                                         <h4 className="font-medium mb-2 flex items-center gap-2">
//                                             <Zap className="h-4 w-4 text-amber-600" />{' '}
//                                             Capacity & Features
//                                         </h4>
//                                         <ul className="space-y-2 text-sm">
//                                             <li className="flex justify-between">
//                                                 <span className="text-muted-foreground">
//                                                     {tier.forProvider
//                                                         ? 'Max APIs:'
//                                                         : 'Max Pods:'}
//                                                 </span>
//                                                 <span className="font-medium">
//                                                     {tier.maxPod}
//                                                 </span>
//                                             </li>
//                                             <li className="flex justify-between">
//                                                 <span className="text-muted-foreground">
//                                                     Tier Level:
//                                                 </span>
//                                                 <span className="font-medium">
//                                                     {tier.tierValue}
//                                                 </span>
//                                             </li>
//                                             <li className="flex justify-between">
//                                                 <span className="text-muted-foreground">
//                                                     Database Support:
//                                                 </span>
//                                                 <span className="font-medium">
//                                                     {tier.name.includes('2') ||
//                                                     Number.parseInt(
//                                                         tier.limitsCpu
//                                                     ) >= 2
//                                                         ? 'Yes'
//                                                         : 'Limited'}
//                                                 </span>
//                                             </li>
//                                         </ul>
//                                     </div>
//                                 </div>
//                                 {tier.forProvider && (
//                                     <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
//                                         <div className="flex items-start gap-2">
//                                             <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
//                                             <div>
//                                                 <h4 className="font-medium text-amber-800">
//                                                     Provider Node Information
//                                                 </h4>
//                                                 <p className="text-sm text-amber-700 mt-1">
//                                                     Provider nodes are used to
//                                                     host and serve your APIs.
//                                                     Each published API will
//                                                     occupy one slot in the
//                                                     maximum API capacity.
//                                                     {tier.name.includes('1') &&
//                                                         ' This tier is suitable for services without database usage.'}
//                                                     {tier.name.includes('2') &&
//                                                         ' This tier supports database services with full resources.'}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 )}
//                                 {!tier.forProvider && (
//                                     <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
//                                         <div className="flex items-start gap-2">
//                                             <Info className="h-5 w-5 text-blue-600 mt-0.5" />
//                                             <div>
//                                                 <h4 className="font-medium text-blue-800">
//                                                     Client Node Information
//                                                 </h4>
//                                                 <p className="text-sm text-blue-700 mt-1">
//                                                     Client nodes are used to
//                                                     consume APIs. Each pod you
//                                                     deploy will occupy one slot
//                                                     in the maximum pod capacity.
//                                                     {tier.tierValue === 1 &&
//                                                         ' This tier is suitable for personal projects and lightweight API usage.'}
//                                                     {tier.tierValue === 2 &&
//                                                         ' This tier is designed for teams and production applications with higher resource demands.'}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>
//                         <DialogFooter className="flex flex-col sm:flex-row gap-2">
//                             <DialogClose asChild>
//                                 <Button variant="outline">Close</Button>
//                             </DialogClose>
//                             <Button
//                                 onClick={() => onRent(tier)}
//                                 disabled={
//                                     isPurchasing || selectedTierId !== tier.id
//                                 }
//                             >
//                                 {isPurchasing && selectedTierId === tier.id ? (
//                                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                 ) : null}
//                                 Rent
//                             </Button>
//                         </DialogFooter>
//                     </>
//                 ) : (
//                     <Alert>
//                         <AlertCircle className="h-4 w-4" />
//                         <AlertTitle>Not Found</AlertTitle>
//                         <AlertDescription>
//                             The requested node tier could not be found.
//                         </AlertDescription>
//                     </Alert>
//                 )}
//             </DialogContent>
//         </Dialog>
//     );
// }

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogClose,
    DialogFooter,
} from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    AlertCircle,
    Info,
    Loader2,
    Server,
    Zap,
    Cpu,
    Database,
    CheckCircle,
    XCircle,
} from 'lucide-react';
import type { NodeTierSchemaType } from '@/validation/nodetierSchema';
import { cn, formatPrice } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { useState } from 'react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '../ui/select';

interface NodeTierDetailDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    tier: NodeTierSchemaType | null;
    isLoading: boolean;
    error: string | null;
    // isPurchasing: boolean;
    // onRent: (tier: NodeTierSchemaType) => void;
    selectedTierId: string | null;
}

export function NodeTierDetailDialog({
    open,
    onOpenChange,
    tier,
    isLoading,
    error,
}: // isPurchasing,
// onRent,
// selectedTierId,
NodeTierDetailDialogProps) {
    const [selectedInterval, setSelectedInterval] = useState<
        'Monthly' | 'Quarterly' | 'Annual'
    >('Monthly');

    // Tính toán % sử dụng tài nguyên (giả lập)
    const getCpuUsagePercent = () => {
        if (!tier) return 0;
        const requests = Number.parseFloat(tier.requestsCpu);
        const limits = Number.parseFloat(tier.limitsCpu) * 1000;
        return Math.floor((requests / limits) * 100);
    };

    const getMemoryUsagePercent = () => {
        if (!tier) return 0;
        const requests = Number.parseFloat(tier.requestsMemory);
        const limits = Number.parseFloat(tier.limitsMemory);
        return Math.round((requests / limits) * 100);
    };

    const isProvider = tier?.forProvider;
    // const isSelected = selectedTierId === tier?.id && isPurchasing;
    const selectedPriceOption =
        tier?.prices.find((p) => p.interval === selectedInterval) ||
        tier?.prices?.[0];

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center min-h-[200px] p-4">
                        <Loader2 className="h-6 w-6 animate-spin" />
                        <p className="text-sm text-muted-foreground mt-2">
                            Loading tier details...
                        </p>
                    </div>
                ) : error ? (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                ) : tier ? (
                    <>
                        <DialogHeader>
                            <div className="flex items-center justify-between">
                                <DialogTitle className="flex items-center gap-2">
                                    {isProvider ? (
                                        <>
                                            <Server className="h-5 w-5 text-emerald-600" />
                                            <span>
                                                {tier.name} - Provider Tier
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <Server className="h-5 w-5 text-blue-600" />
                                            <span>
                                                {tier.name} - Client Tier
                                            </span>
                                        </>
                                    )}
                                </DialogTitle>
                                <Badge
                                    className={cn(
                                        'px-3 py-1 text-xs font-medium',
                                        isProvider
                                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                            : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                                    )}
                                >
                                    {isProvider ? 'Provider' : 'Client'} Tier{' '}
                                    {tier.tierValue}
                                </Badge>
                            </div>
                            <DialogDescription>
                                Detailed specifications and features of this
                                node tier
                            </DialogDescription>
                        </DialogHeader>

                        <div className="py-4">
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-baseline">
                                    <p
                                        className={cn(
                                            'text-2xl font-bold',
                                            isProvider
                                                ? 'text-emerald-700'
                                                : 'text-blue-700'
                                        )}
                                    >
                                        {selectedPriceOption
                                            ? formatPrice(
                                                  selectedPriceOption.amount
                                              )
                                            : 'N/A'}
                                    </p>
                                    <span className="text-sm text-muted-foreground ml-2">
                                        /
                                        {selectedInterval
                                            .toLowerCase()
                                            .replace('ly', '')}
                                    </span>
                                </div>

                                <div className="max-w-[200px] w-full sm:w-1/2">
                                    <Select
                                        value={selectedInterval}
                                        onValueChange={(value) =>
                                            setSelectedInterval(
                                                value as
                                                    | 'Monthly'
                                                    | 'Quarterly'
                                                    | 'Annual'
                                            )
                                        }
                                    >
                                        <SelectTrigger
                                            className={cn(
                                                isProvider
                                                    ? 'border-emerald-200'
                                                    : 'border-blue-200'
                                            )}
                                        >
                                            <SelectValue placeholder="Select billing interval" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {tier.prices.map((price) => (
                                                <SelectItem
                                                    key={price.interval}
                                                    value={price.interval}
                                                >
                                                    {price.interval} (
                                                    {formatPrice(price.amount)})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <Separator className="my-4" />

                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-medium mb-2">
                                        Description
                                    </h4>
                                    <p className="text-sm text-muted-foreground">
                                        {tier.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div
                                        className={cn(
                                            'border rounded-lg p-4',
                                            isProvider
                                                ? 'border-emerald-200'
                                                : 'border-blue-200'
                                        )}
                                    >
                                        <h4 className="font-medium mb-3 flex items-center gap-2">
                                            <Cpu
                                                className={cn(
                                                    'h-4 w-4',
                                                    isProvider
                                                        ? 'text-emerald-600'
                                                        : 'text-blue-600'
                                                )}
                                            />{' '}
                                            Resource Allocation
                                        </h4>
                                        <ul className="space-y-3 text-sm">
                                            <li>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-muted-foreground">
                                                        CPU Requests:
                                                    </span>
                                                    <span className="font-medium">
                                                        {tier.requestsCpu}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-muted-foreground">
                                                        CPU Limits:
                                                    </span>
                                                    <span
                                                        className={cn(
                                                            'font-medium',
                                                            isProvider
                                                                ? 'text-emerald-700'
                                                                : 'text-blue-700'
                                                        )}
                                                    >
                                                        {tier.limitsCpu}
                                                    </span>
                                                </div>
                                                <Progress
                                                    value={getCpuUsagePercent()}
                                                    className={cn(
                                                        'h-2',
                                                        isProvider
                                                            ? '[&>div]:bg-emerald-500 bg-emerald-100'
                                                            : '[&>div]:bg-blue-500 bg-blue-100'
                                                    )}
                                                />
                                                <div className="flex justify-between mt-1">
                                                    <span className="text-xs text-muted-foreground">
                                                        Usage
                                                    </span>
                                                    <span className="text-xs font-medium">
                                                        {getCpuUsagePercent()}%
                                                    </span>
                                                </div>
                                            </li>

                                            <li>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-muted-foreground">
                                                        Memory Requests:
                                                    </span>
                                                    <span className="font-medium">
                                                        {tier.requestsMemory}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between mb-1">
                                                    <span className="text-muted-foreground">
                                                        Memory Limits:
                                                    </span>
                                                    <span
                                                        className={cn(
                                                            'font-medium',
                                                            isProvider
                                                                ? 'text-emerald-700'
                                                                : 'text-blue-700'
                                                        )}
                                                    >
                                                        {tier.limitsMemory}
                                                    </span>
                                                </div>
                                                <Progress
                                                    value={getMemoryUsagePercent()}
                                                    className={cn(
                                                        'h-2',
                                                        isProvider
                                                            ? '[&>div]:bg-emerald-500 bg-emerald-100'
                                                            : '[&>div]:bg-blue-500 bg-blue-100'
                                                    )}
                                                />
                                                <div className="flex justify-between mt-1">
                                                    <span className="text-xs text-muted-foreground">
                                                        Usage
                                                    </span>
                                                    <span className="text-xs font-medium">
                                                        {getMemoryUsagePercent()}
                                                        %
                                                    </span>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>

                                    <div
                                        className={cn(
                                            'border rounded-lg p-4',
                                            isProvider
                                                ? 'border-emerald-200'
                                                : 'border-blue-200'
                                        )}
                                    >
                                        <h4 className="font-medium mb-3 flex items-center gap-2">
                                            {isProvider ? (
                                                <Database className="h-4 w-4 text-emerald-600" />
                                            ) : (
                                                <Zap className="h-4 w-4 text-blue-600" />
                                            )}{' '}
                                            Capacity & Features
                                        </h4>
                                        <ul className="space-y-2 text-sm">
                                            <li className="flex justify-between">
                                                <span className="text-muted-foreground">
                                                    {isProvider
                                                        ? 'Max APIs:'
                                                        : 'Max Pods:'}
                                                </span>
                                                <span
                                                    className={cn(
                                                        'font-medium',
                                                        isProvider
                                                            ? 'text-emerald-700'
                                                            : 'text-blue-700'
                                                    )}
                                                >
                                                    {tier.maxPod}
                                                </span>
                                            </li>
                                            <li className="flex justify-between">
                                                <span className="text-muted-foreground">
                                                    Tier Level:
                                                </span>
                                                <span className="font-medium">
                                                    {tier.tierValue}
                                                </span>
                                            </li>
                                            <li className="flex justify-between">
                                                <span className="text-muted-foreground">
                                                    Database Support:
                                                </span>
                                                <span className="font-medium">
                                                    {tier.name.includes('2') ||
                                                    Number.parseInt(
                                                        tier.limitsCpu
                                                    ) >= 2 ? (
                                                        <span className="flex items-center text-green-600">
                                                            <CheckCircle className="h-3.5 w-3.5 mr-1" />
                                                            Yes
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center text-amber-600">
                                                            <AlertCircle className="h-3.5 w-3.5 mr-1" />
                                                            Limited
                                                        </span>
                                                    )}
                                                </span>
                                            </li>
                                            <li className="flex justify-between">
                                                <span className="text-muted-foreground">
                                                    Auto-scaling:
                                                </span>
                                                <span className="font-medium">
                                                    {tier.tierValue >= 2 ? (
                                                        <span className="flex items-center text-green-600">
                                                            <CheckCircle className="h-3.5 w-3.5 mr-1" />
                                                            Yes
                                                        </span>
                                                    ) : (
                                                        <span className="flex items-center text-gray-500">
                                                            <XCircle className="h-3.5 w-3.5 mr-1" />
                                                            No
                                                        </span>
                                                    )}
                                                </span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                {isProvider ? (
                                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                                        <div className="flex items-start gap-2">
                                            <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                                            <div>
                                                <h4 className="font-medium text-amber-800">
                                                    Provider Node Information
                                                </h4>
                                                <p className="text-sm text-amber-700 mt-1">
                                                    Provider nodes are used to
                                                    host and serve your APIs.
                                                    Each published API will
                                                    occupy one slot in the
                                                    maximum API capacity.
                                                    {tier.name.includes('1') &&
                                                        ' This tier is suitable for services without database usage.'}
                                                    {tier.name.includes('2') &&
                                                        ' This tier supports database services with full resources.'}
                                                </p>
                                                <div className="mt-3 grid grid-cols-2 gap-2">
                                                    <div className="flex items-center gap-1.5">
                                                        <CheckCircle className="h-3.5 w-3.5 text-amber-600" />
                                                        <span className="text-xs text-amber-700">
                                                            API Monitoring
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <CheckCircle className="h-3.5 w-3.5 text-amber-600" />
                                                        <span className="text-xs text-amber-700">
                                                            Usage Analytics
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <CheckCircle className="h-3.5 w-3.5 text-amber-600" />
                                                        <span className="text-xs text-amber-700">
                                                            Automatic Backups
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <CheckCircle className="h-3.5 w-3.5 text-amber-600" />
                                                        <span className="text-xs text-amber-700">
                                                            24/7 Support
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                        <div className="flex items-start gap-2">
                                            <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                                            <div>
                                                <h4 className="font-medium text-blue-800">
                                                    Client Node Information
                                                </h4>
                                                <p className="text-sm text-blue-700 mt-1">
                                                    Client nodes are used to
                                                    consume APIs. Each pod you
                                                    deploy will occupy one slot
                                                    in the maximum pod capacity.
                                                    {tier.tierValue === 1 &&
                                                        ' This tier is suitable for personal projects and lightweight API usage.'}
                                                    {tier.tierValue === 2 &&
                                                        ' This tier is designed for teams and production applications with higher resource demands.'}
                                                </p>
                                                <div className="mt-3 grid grid-cols-2 gap-2">
                                                    <div className="flex items-center gap-1.5">
                                                        <CheckCircle className="h-3.5 w-3.5 text-blue-600" />
                                                        <span className="text-xs text-blue-700">
                                                            Pod Monitoring
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <CheckCircle className="h-3.5 w-3.5 text-blue-600" />
                                                        <span className="text-xs text-blue-700">
                                                            Resource Metrics
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <CheckCircle className="h-3.5 w-3.5 text-blue-600" />
                                                        <span className="text-xs text-blue-700">
                                                            API Integration
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5">
                                                        <CheckCircle className="h-3.5 w-3.5 text-blue-600" />
                                                        <span className="text-xs text-blue-700">
                                                            Technical Support
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <DialogFooter className="flex flex-col sm:flex-row gap-2">
                            <DialogClose asChild>
                                <Button variant="outline">Close</Button>
                            </DialogClose>
                            {/* <Button
                                className={cn(
                                    isProvider
                                        ? 'bg-emerald-600 hover:bg-emerald-700'
                                        : 'bg-blue-600 hover:bg-blue-700'
                                )}
                                onClick={() => onRent(tier)}
                                disabled={isPurchasing}
                            >
                                {isSelected ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    'Rent Now'
                                )}
                            </Button> */}
                        </DialogFooter>
                    </>
                ) : (
                    <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Not Found</AlertTitle>
                        <AlertDescription>
                            The requested node tier could not be found.
                        </AlertDescription>
                    </Alert>
                )}
            </DialogContent>
        </Dialog>
    );
}
