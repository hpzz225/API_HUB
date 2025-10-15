// import { cn, formatPrice } from '@/lib/utils';
// import { Badge } from '../ui/badge';
// import { Card, CardContent, CardFooter, CardHeader } from '../ui/card';
// import { Separator } from '../ui/separator';
// import { Cpu, Database, Loader2, MemoryStick, Zap } from 'lucide-react';
// import { Button } from '../ui/button';
// import type { NodeTierSchemaType } from '@/validation/nodetierSchema';

import { NodeTierSchemaType } from '@/validation/nodetierSchema';
import { TierCard } from './tier-card';

// interface NodeTierGridProps {
//     tiers: NodeTierSchemaType[];
//     isPurchasing: boolean;
//     selectedTierId: string | null;
//     onViewDetails: (tierId: string) => void;
//     onRent: (tier: NodeTierSchemaType) => void;
// }

// export const NodeTierGrid = ({
//     tiers,
//     isPurchasing,
//     selectedTierId,
//     onViewDetails,
//     onRent,
// }: NodeTierGridProps) => {
//     return (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {tiers.map((tier) => {
//                 const isProvider = tier.forProvider;
//                 const isSelected = selectedTierId === tier.id && isPurchasing;

//                 return (
//                     <Card
//                         key={tier.id}
//                         className={cn(
//                             'flex flex-col overflow-hidden transition-all duration-200 hover:shadow-lg border-2',
//                             isProvider
//                                 ? isSelected
//                                     ? 'border-emerald-500'
//                                     : 'hover:border-emerald-300 border-transparent'
//                                 : isSelected
//                                 ? 'border-blue-500'
//                                 : 'hover:border-blue-300 border-transparent'
//                         )}
//                     >
//                         <CardHeader className="pb-2">
//                             <div className="flex justify-between items-start">
//                                 <div>
//                                     <h3 className="text-2xl font-bold">
//                                         {tier.name}
//                                     </h3>
//                                     <p className="text-sm text-muted-foreground mt-1">
//                                         {isProvider ? 'Provider' : 'Client'}{' '}
//                                         Tier {tier.tierValue}
//                                     </p>
//                                 </div>
//                                 <Badge
//                                     className={cn(
//                                         'px-3 py-1 text-xs font-medium rounded-full',
//                                         isProvider
//                                             ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
//                                             : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
//                                     )}
//                                 >
//                                     {isProvider ? 'Provider' : 'Client'}
//                                 </Badge>
//                             </div>

//                             <div className="mt-6 mb-2">
//                                 <div className="flex items-baseline">
//                                     <span
//                                         className={cn(
//                                             'text-4xl font-extrabold',
//                                             isProvider
//                                                 ? 'text-emerald-700'
//                                                 : 'text-blue-700'
//                                         )}
//                                     >
//                                         {formatPrice(tier.price)}
//                                     </span>
//                                     <span className="text-sm text-muted-foreground ml-2">
//                                         /month
//                                     </span>
//                                 </div>
//                             </div>
//                         </CardHeader>

//                         <CardContent className="flex-grow pt-6">
//                             <p className="text-muted-foreground mb-4 line-clamp-2">
//                                 {tier.description}
//                             </p>
//                             <Separator className="my-4" />

//                             <div className="space-y-5">
//                                 <div
//                                     className={cn(
//                                         'flex items-start gap-3 p-3 rounded-lg',
//                                         isProvider
//                                             ? 'bg-emerald-50'
//                                             : 'bg-blue-50'
//                                     )}
//                                 >
//                                     <Cpu
//                                         className={cn(
//                                             'h-5 w-5 mt-1',
//                                             isProvider
//                                                 ? 'text-emerald-600'
//                                                 : 'text-blue-600'
//                                         )}
//                                     />
//                                     <div className="w-full">
//                                         <p className="font-medium">CPU</p>
//                                         <div className="flex justify-between w-full">
//                                             <p className="text-sm text-muted-foreground">
//                                                 Requests: {tier.requestsCpu}
//                                             </p>
//                                             <p
//                                                 className={cn(
//                                                     'text-sm font-medium',
//                                                     isProvider
//                                                         ? 'text-emerald-700'
//                                                         : 'text-blue-700'
//                                                 )}
//                                             >
//                                                 Limits: {tier.limitsCpu}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div
//                                     className={cn(
//                                         'flex items-start gap-3 p-3 rounded-lg',
//                                         isProvider
//                                             ? 'bg-emerald-50'
//                                             : 'bg-blue-50'
//                                     )}
//                                 >
//                                     <MemoryStick
//                                         className={cn(
//                                             'h-5 w-5 mt-1',
//                                             isProvider
//                                                 ? 'text-emerald-600'
//                                                 : 'text-blue-600'
//                                         )}
//                                     />
//                                     <div className="w-full">
//                                         <p className="font-medium">Memory</p>
//                                         <div className="flex justify-between w-full">
//                                             <p className="text-sm text-muted-foreground">
//                                                 Requests: {tier.requestsMemory}
//                                             </p>
//                                             <p
//                                                 className={cn(
//                                                     'text-sm font-medium',
//                                                     isProvider
//                                                         ? 'text-emerald-700'
//                                                         : 'text-blue-700'
//                                                 )}
//                                             >
//                                                 Limits: {tier.limitsMemory}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div
//                                     className={cn(
//                                         'flex items-start gap-3 p-3 rounded-lg',
//                                         isProvider
//                                             ? 'bg-emerald-50'
//                                             : 'bg-blue-50'
//                                     )}
//                                 >
//                                     {isProvider ? (
//                                         <Database className="h-5 w-5 text-emerald-600 mt-1" />
//                                     ) : (
//                                         <Zap className="h-5 w-5 text-blue-600 mt-1" />
//                                     )}
//                                     <div>
//                                         <p className="font-medium">Capacity</p>
//                                         <p className="text-sm">
//                                             <span className="text-muted-foreground">
//                                                 {isProvider
//                                                     ? 'Max APIs:'
//                                                     : 'Max Pods:'}{' '}
//                                             </span>
//                                             <span
//                                                 className={cn(
//                                                     'font-medium',
//                                                     isProvider
//                                                         ? 'text-emerald-700'
//                                                         : 'text-blue-700'
//                                                 )}
//                                             >
//                                                 {tier.maxPod}
//                                             </span>
//                                         </p>
//                                     </div>
//                                 </div>

//                                 <div className="flex items-center gap-2 mt-4">
//                                     <Zap
//                                         className={cn(
//                                             'h-4 w-4',
//                                             isProvider
//                                                 ? 'text-emerald-600'
//                                                 : 'text-blue-600'
//                                         )}
//                                     />
//                                     <span className="text-sm font-medium">
//                                         {isProvider
//                                             ? 'Optimized for API providers'
//                                             : 'Optimized for client deployments'}
//                                     </span>
//                                 </div>
//                             </div>
//                         </CardContent>

//                         <CardFooter className="flex flex-col space-y-3 pt-4 pb-6">
//                             <Button
//                                 variant="outline"
//                                 className={cn(
//                                     'w-full',
//                                     isProvider
//                                         ? 'hover:border-emerald-200 hover:text-emerald-700'
//                                         : 'hover:border-blue-200 hover:text-blue-700'
//                                 )}
//                                 onClick={() => onViewDetails(tier.id)}
//                             >
//                                 View Details
//                             </Button>
//                             <Button
//                                 className={cn(
//                                     'w-full',
//                                     isProvider
//                                         ? 'bg-emerald-600 hover:bg-emerald-700'
//                                         : 'bg-blue-600 hover:bg-blue-700'
//                                 )}
//                                 onClick={() => onRent(tier)}
//                                 disabled={isPurchasing}
//                             >
//                                 {isPurchasing && selectedTierId === tier.id ? (
//                                     <>
//                                         <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                         Processing...
//                                     </>
//                                 ) : (
//                                     'Rent Now'
//                                 )}
//                             </Button>
//                         </CardFooter>
//                     </Card>
//                 );
//             })}
//         </div>
//     );
// };
interface NodeTierGridProps {
    tiers: NodeTierSchemaType[];
    // isPurchasing: boolean;
    selectedTierId: string | null;
    onViewDetails: (tierId: string) => void;
    // onRent: (tier: NodeTierSchemaType) => void;
}

export const NodeTierGrid = ({
    tiers,
    // isPurchasing,
    selectedTierId,
    onViewDetails,
}: // onRent,
NodeTierGridProps) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tiers.map((tier) => (
                <TierCard
                    key={tier.id}
                    tier={tier}
                    // isPurchasing={isPurchasing}
                    // isSelected={selectedTierId === tier.id && isPurchasing}
                    isSelected={selectedTierId === tier.id}
                    onViewDetails={onViewDetails}
                    // onRent={onRent}
                />
            ))}
        </div>
    );
};
