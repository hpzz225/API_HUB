// import {
//     Table,
//     TableBody,
//     TableCell,
//     TableHead,
//     TableHeader,
//     TableRow,
// } from '@/components/ui/table';
// import type { NodeTierSchemaType } from '@/validation/nodetierSchema';
// import { Badge } from '../ui/badge';
// import { cn, formatPrice } from '@/lib/utils';
// import { Button } from '../ui/button';
// import { Loader2 } from 'lucide-react';

// interface NodeTierTableProps {
//     tiers: NodeTierSchemaType[];
//     isPurchasing: boolean;
//     selectedTierId: string | null;
//     onViewDetails: (tierId: string) => void;
//     onRent: (tier: NodeTierSchemaType) => void;
// }

// export const NodeTierTable = ({
//     tiers,
//     isPurchasing,
//     selectedTierId,
//     onViewDetails,
//     onRent,
// }: NodeTierTableProps) => {
//     return (
//         <div className="rounded-md border overflow-auto">
//             <Table className="w-full border-collapse">
//                 <TableHeader>
//                     <TableRow className="bg-gray-50">
//                         <TableHead className="border p-4 text-left font-medium">
//                             Feature
//                         </TableHead>
//                         {tiers.map((tier) => {
//                             const isProvider = tier.forProvider;

//                             return (
//                                 <TableHead
//                                     key={tier.id}
//                                     className={cn(
//                                         'border p-4 text-center',
//                                         isProvider
//                                             ? 'bg-emerald-50'
//                                             : 'bg-blue-50'
//                                     )}
//                                 >
//                                     <div className="flex flex-col items-center">
//                                         <Badge
//                                             className={cn(
//                                                 'mb-1',
//                                                 isProvider
//                                                     ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-emerald-200'
//                                                     : 'bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200'
//                                             )}
//                                         >
//                                             {isProvider ? 'Provider' : 'Client'}{' '}
//                                             Tier {tier.tierValue}
//                                         </Badge>
//                                         <span className="text-lg font-bold">
//                                             {tier.name}
//                                         </span>
//                                         <span
//                                             className={cn(
//                                                 'text-xl font-bold mt-1',
//                                                 isProvider
//                                                     ? 'text-emerald-700'
//                                                     : 'text-blue-700'
//                                             )}
//                                         >
//                                             {formatPrice(tier.price)}
//                                         </span>
//                                     </div>
//                                 </TableHead>
//                             );
//                         })}
//                     </TableRow>
//                 </TableHeader>
//                 <TableBody>
//                     <TableRow>
//                         <TableCell className="border p-4 bg-gray-50 font-medium">
//                             CPU
//                         </TableCell>
//                         {tiers.map((tier) => {
//                             const isProvider = tier.forProvider;

//                             return (
//                                 <TableCell
//                                     key={tier.id}
//                                     className={cn(
//                                         'border p-4 text-center',
//                                         selectedTierId === tier.id &&
//                                             isPurchasing
//                                             ? isProvider
//                                                 ? 'bg-emerald-50/50'
//                                                 : 'bg-blue-50/50'
//                                             : ''
//                                     )}
//                                 >
//                                     <div className="flex flex-col items-center">
//                                         <span className="font-medium">
//                                             {tier.requestsCpu}
//                                         </span>
//                                         <span className="text-sm text-gray-500">
//                                             requests
//                                         </span>
//                                         <span
//                                             className={cn(
//                                                 'font-medium mt-1',
//                                                 isProvider
//                                                     ? 'text-emerald-700'
//                                                     : 'text-blue-700'
//                                             )}
//                                         >
//                                             {tier.limitsCpu}
//                                         </span>
//                                         <span className="text-sm text-gray-500">
//                                             limits
//                                         </span>
//                                     </div>
//                                 </TableCell>
//                             );
//                         })}
//                     </TableRow>
//                     <TableRow>
//                         <TableCell className="border p-4 bg-gray-50 font-medium">
//                             Memory
//                         </TableCell>
//                         {tiers.map((tier) => {
//                             const isProvider = tier.forProvider;

//                             return (
//                                 <TableCell
//                                     key={tier.id}
//                                     className={cn(
//                                         'border p-4 text-center',
//                                         selectedTierId === tier.id &&
//                                             isPurchasing
//                                             ? isProvider
//                                                 ? 'bg-emerald-50/50'
//                                                 : 'bg-blue-50/50'
//                                             : ''
//                                     )}
//                                 >
//                                     <div className="flex flex-col items-center">
//                                         <span className="font-medium">
//                                             {tier.requestsMemory}
//                                         </span>
//                                         <span className="text-sm text-gray-500">
//                                             requests
//                                         </span>
//                                         <span
//                                             className={cn(
//                                                 'font-medium mt-1',
//                                                 isProvider
//                                                     ? 'text-emerald-700'
//                                                     : 'text-blue-700'
//                                             )}
//                                         >
//                                             {tier.limitsMemory}
//                                         </span>
//                                         <span className="text-sm text-gray-500">
//                                             limits
//                                         </span>
//                                     </div>
//                                 </TableCell>
//                             );
//                         })}
//                     </TableRow>
//                     <TableRow>
//                         <TableCell className="border p-4 bg-gray-50 font-medium">
//                             {tiers.some((tier) => tier.forProvider)
//                                 ? 'Max APIs/Pods'
//                                 : 'Max Pods'}
//                         </TableCell>
//                         {tiers.map((tier) => {
//                             const isProvider = tier.forProvider;

//                             return (
//                                 <TableCell
//                                     key={tier.id}
//                                     className={cn(
//                                         'border p-4 text-center',
//                                         selectedTierId === tier.id &&
//                                             isPurchasing
//                                             ? isProvider
//                                                 ? 'bg-emerald-50/50'
//                                                 : 'bg-blue-50/50'
//                                             : ''
//                                     )}
//                                 >
//                                     <div className="flex flex-col items-center">
//                                         <span
//                                             className={cn(
//                                                 'font-medium text-lg',
//                                                 isProvider
//                                                     ? 'text-emerald-700'
//                                                     : 'text-blue-700'
//                                             )}
//                                         >
//                                             {tier.maxPod}
//                                         </span>
//                                         <span className="text-sm text-gray-500">
//                                             {isProvider ? 'APIs' : 'pods'}
//                                         </span>
//                                     </div>
//                                 </TableCell>
//                             );
//                         })}
//                     </TableRow>
//                     <TableRow>
//                         <TableCell className="border p-4 bg-gray-50 font-medium">
//                             Actions
//                         </TableCell>
//                         {tiers.map((tier) => {
//                             const isProvider = tier.forProvider;
//                             const isSelected =
//                                 selectedTierId === tier.id && isPurchasing;

//                             return (
//                                 <TableCell
//                                     key={tier.id}
//                                     className={cn(
//                                         'border p-4 text-center',
//                                         isSelected
//                                             ? isProvider
//                                                 ? 'bg-emerald-50/50'
//                                                 : 'bg-blue-50/50'
//                                             : ''
//                                     )}
//                                 >
//                                     <div className="flex flex-col gap-2">
//                                         <Button
//                                             variant="outline"
//                                             className={cn(
//                                                 'w-full',
//                                                 isProvider
//                                                     ? 'hover:border-emerald-200 hover:text-emerald-700'
//                                                     : 'hover:border-blue-200 hover:text-blue-700'
//                                             )}
//                                             onClick={() =>
//                                                 onViewDetails(tier.id)
//                                             }
//                                         >
//                                             View Details
//                                         </Button>
//                                         <Button
//                                             className={cn(
//                                                 'w-full',
//                                                 isProvider
//                                                     ? 'bg-emerald-600 hover:bg-emerald-700'
//                                                     : 'bg-blue-600 hover:bg-blue-700'
//                                             )}
//                                             onClick={() => onRent(tier)}
//                                             disabled={isPurchasing}
//                                         >
//                                             {isSelected ? (
//                                                 <>
//                                                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                                     Processing...
//                                                 </>
//                                             ) : (
//                                                 'Rent Now'
//                                             )}
//                                         </Button>
//                                     </div>
//                                 </TableCell>
//                             );
//                         })}
//                     </TableRow>
//                 </TableBody>
//             </Table>
//         </div>
//     );
// };

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type { NodeTierSchemaType } from '@/validation/nodetierSchema';
import { TierTableColumn } from './tier-table-column';

interface NodeTierTableProps {
    tiers: NodeTierSchemaType[];
    // isPurchasing: boolean;
    selectedTierId: string | null;
    onViewDetails: (tierId: string) => void;
    // onRent: (tier: NodeTierSchemaType) => void;
}

export const NodeTierTable = ({
    tiers,
    // isPurchasing,
    selectedTierId,
    onViewDetails,
}: // onRent,
NodeTierTableProps) => {
    // Tạo các cột tier
    const tierColumns = tiers.map((tier) =>
        TierTableColumn({
            tier,
            // isPurchasing,
            isSelected: selectedTierId === tier.id,
            // isSelected: selectedTierId === tier.id && isPurchasing,
            onViewDetails,
            // onRent,
        })
    );

    return (
        <div className="rounded-md border overflow-auto">
            <Table className="w-full border-collapse">
                <TableHeader>
                    <TableRow className="bg-gray-50">
                        <TableHead className="border p-4 text-left font-medium">
                            Feature
                        </TableHead>
                        {tierColumns.map((column) => column.header)}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell className="border p-4 bg-gray-50 font-medium">
                            CPU
                        </TableCell>
                        {tierColumns.map((column) => column.cpu)}
                    </TableRow>
                    <TableRow>
                        <TableCell className="border p-4 bg-gray-50 font-medium">
                            Memory
                        </TableCell>
                        {tierColumns.map((column) => column.memory)}
                    </TableRow>
                    <TableRow>
                        <TableCell className="border p-4 bg-gray-50 font-medium">
                            {tiers.some((tier) => tier.forProvider)
                                ? 'Max APIs/Pods'
                                : 'Max Pods'}
                        </TableCell>
                        {tierColumns.map((column) => column.capacity)}
                    </TableRow>
                    <TableRow>
                        <TableCell className="border p-4 bg-gray-50 font-medium">
                            Actions
                        </TableCell>
                        {tierColumns.map((column) => column.actions)}
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    );
};
