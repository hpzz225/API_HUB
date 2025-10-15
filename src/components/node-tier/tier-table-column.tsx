import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TableCell, TableHead } from '@/components/ui/table';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn, formatPrice } from '@/lib/utils';
import type { NodeTierSchemaType } from '@/validation/nodetierSchema';

interface TierTableColumnProps {
    tier: NodeTierSchemaType;
    // isPurchasing: boolean;
    isSelected: boolean;
    onViewDetails: (tierId: string) => void;
    // onRent: (tier: NodeTierSchemaType) => void;
}

export const TierTableColumn = ({
    tier,
    // isPurchasing,
    isSelected,
    onViewDetails,
}: // onRent,
TierTableColumnProps) => {
    const isProvider = tier.forProvider;
    const [selectedInterval, setSelectedInterval] = useState<
        'Monthly' | 'Quarterly' | 'Annual'
    >('Monthly');

    const selectedPrice =
        tier.prices.find((p) => p.interval === selectedInterval) ||
        tier.prices[0];

    return {
        header: (
            <TableHead
                key={`header-${tier.id}`}
                className={cn(
                    'border p-4 text-center',
                    isProvider ? 'bg-emerald-50' : 'bg-blue-50'
                )}
            >
                <div className="flex flex-col items-center">
                    <Badge
                        className={cn(
                            'mb-1',
                            isProvider
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-emerald-200'
                                : 'bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200'
                        )}
                    >
                        {isProvider ? 'Provider' : 'Client'} Tier{' '}
                        {tier.tierValue}
                    </Badge>
                    <span className="text-lg font-bold">{tier.name}</span>
                    <div className="mt-2 flex flex-col items-center gap-1">
                        <span
                            className={cn(
                                'text-xl font-bold',
                                isProvider
                                    ? 'text-emerald-700'
                                    : 'text-blue-700'
                            )}
                        >
                            {formatPrice(selectedPrice.amount)}
                        </span>
                        <Select
                            value={selectedInterval}
                            onValueChange={(value) =>
                                setSelectedInterval(
                                    value as 'Monthly' | 'Quarterly' | 'Annual'
                                )
                            }
                        >
                            <SelectTrigger
                                className={cn(
                                    'w-full h-8 text-xs px-2',
                                    isProvider
                                        ? 'border-emerald-200'
                                        : 'border-blue-200'
                                )}
                            >
                                <SelectValue placeholder="Select billing" />
                            </SelectTrigger>
                            <SelectContent>
                                {tier.prices.map((price) => (
                                    <SelectItem
                                        key={price.interval}
                                        value={price.interval}
                                    >
                                        {price.interval}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </TableHead>
        ),
        cpu: (
            <TableCell
                key={`cpu-${tier.id}`}
                className={cn(
                    'border p-4 text-center',
                    isSelected
                        ? isProvider
                            ? 'bg-emerald-50/50'
                            : 'bg-blue-50/50'
                        : ''
                )}
            >
                <div className="flex flex-col items-center">
                    <span className="font-medium">{tier.requestsCpu}</span>
                    <span className="text-sm text-gray-500">requests</span>
                    <span
                        className={cn(
                            'font-medium mt-1',
                            isProvider ? 'text-emerald-700' : 'text-blue-700'
                        )}
                    >
                        {tier.limitsCpu}
                    </span>
                    <span className="text-sm text-gray-500">limits</span>
                </div>
            </TableCell>
        ),
        memory: (
            <TableCell
                key={`memory-${tier.id}`}
                className={cn(
                    'border p-4 text-center',
                    isSelected
                        ? isProvider
                            ? 'bg-emerald-50/50'
                            : 'bg-blue-50/50'
                        : ''
                )}
            >
                <div className="flex flex-col items-center">
                    <span className="font-medium">{tier.requestsMemory}</span>
                    <span className="text-sm text-gray-500">requests</span>
                    <span
                        className={cn(
                            'font-medium mt-1',
                            isProvider ? 'text-emerald-700' : 'text-blue-700'
                        )}
                    >
                        {tier.limitsMemory}
                    </span>
                    <span className="text-sm text-gray-500">limits</span>
                </div>
            </TableCell>
        ),
        capacity: (
            <TableCell
                key={`capacity-${tier.id}`}
                className={cn(
                    'border p-4 text-center',
                    isSelected
                        ? isProvider
                            ? 'bg-emerald-50/50'
                            : 'bg-blue-50/50'
                        : ''
                )}
            >
                <div className="flex flex-col items-center">
                    <span
                        className={cn(
                            'font-medium text-lg',
                            isProvider ? 'text-emerald-700' : 'text-blue-700'
                        )}
                    >
                        {tier.maxPod}
                    </span>
                    <span className="text-sm text-gray-500">
                        {isProvider ? 'APIs' : 'pods'}
                    </span>
                </div>
            </TableCell>
        ),
        actions: (
            <TableCell
                key={`actions-${tier.id}`}
                className={cn(
                    'border p-4 text-center',
                    isSelected
                        ? isProvider
                            ? 'bg-emerald-50/50'
                            : 'bg-blue-50/50'
                        : ''
                )}
            >
                <div className="flex flex-col gap-2">
                    <Button
                        variant="outline"
                        className={cn(
                            'w-full',
                            isProvider
                                ? 'hover:border-emerald-200 hover:text-emerald-700'
                                : 'hover:border-blue-200 hover:text-blue-700'
                        )}
                        onClick={() => onViewDetails(tier.id)}
                    >
                        View Details
                    </Button>
                    {/* <Button
                        className={cn(
                            'w-full',
                            isProvider
                                ? 'bg-emerald-600 hover:bg-emerald-700'
                                : 'bg-blue-600 hover:bg-blue-700'
                        )}
                        onClick={() => {
                            // Tạo bản sao của tier với giá đã chọn
                            const tierWithSelectedPrice = {
                                ...tier,
                                selectedPrice,
                            };
                            onRent(tierWithSelectedPrice);
                        }}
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
                </div>
            </TableCell>
        ),
    };
};
