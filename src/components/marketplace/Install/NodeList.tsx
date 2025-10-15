// import { Badge } from '@/components/ui/badge';
// import {
//     Tooltip,
//     TooltipContent,
//     TooltipProvider,
//     TooltipTrigger,
// } from '@/components/ui/tooltip';
// import { cn, getExpiryColor, getNodeStateColor } from '@/lib/utils';
// import type { NodeWithTier } from '@/types';
// import { Calendar, Cpu, HardDrive, Info, PlusCircle } from 'lucide-react';
// import { Link } from 'react-router-dom';

// interface NodeListProps {
//     nodes: NodeWithTier[];
//     selectedNode: NodeWithTier | null;
//     onSelect: (node: NodeWithTier) => void;
//     disabled: boolean;
// }

// export const NodeList = ({
//     nodes,
//     selectedNode,
//     onSelect,
//     disabled,
// }: NodeListProps) => {
//     return (
//         <div className="flex flex-col gap-2">
//             {nodes.map((node) => (
//                 <div
//                     key={node.id}
//                     onClick={disabled ? undefined : () => onSelect(node)}
//                     className={cn(
//                         'p-4 rounded-lg border-2 transition-all cursor-pointer',
//                         selectedNode?.id === node.id
//                             ? 'border-primary bg-primary/5'
//                             : 'border-border hover:border-primary/50'
//                     )}
//                 >
//                     <div className="flex items-center justify-between mb-2">
//                         <div className="flex items-center space-x-3">
//                             <div>
//                                 <p className="font-medium text-sm">
//                                     {node.name}
//                                 </p>
//                                 <p className="text-xs text-gray-500">
//                                     ID: {node.id.substring(0, 8)}...
//                                 </p>
//                             </div>
//                         </div>
//                         <Badge
//                             className={cn(
//                                 'text-xs',
//                                 getNodeStateColor(node.state)
//                             )}
//                         >
//                             {node.state}
//                         </Badge>
//                     </div>
//                     <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
//                         {node.tierInfo ? (
//                             <>
//                                 <span className="text-gray-500">Tier:</span>
//                                 <span>{node.tierInfo.name}</span>
//                                 <TooltipProvider>
//                                     <Tooltip>
//                                         <TooltipTrigger asChild>
//                                             <span className="text-gray-500 flex items-center">
//                                                 CPU:{' '}
//                                                 <Info className="h-3 w-3 ml-1 text-gray-400" />
//                                             </span>
//                                         </TooltipTrigger>
//                                         <TooltipContent>
//                                             <p>CPU allocation for this node</p>
//                                         </TooltipContent>
//                                     </Tooltip>
//                                 </TooltipProvider>
//                                 <span className="flex items-center">
//                                     <Cpu className="h-3 w-3 mr-1 text-gray-400" />
//                                     {node.tierInfo.requestsCpu} /{' '}
//                                     {node.tierInfo.limitsCpu}
//                                 </span>
//                                 <TooltipProvider>
//                                     <Tooltip>
//                                         <TooltipTrigger asChild>
//                                             <span className="text-gray-500 flex items-center">
//                                                 Memory:{' '}
//                                                 <Info className="h-3 w-3 ml-1 text-gray-400" />
//                                             </span>
//                                         </TooltipTrigger>
//                                         <TooltipContent>
//                                             <p>
//                                                 Memory allocation for this node
//                                             </p>
//                                         </TooltipContent>
//                                     </Tooltip>
//                                 </TooltipProvider>
//                                 <span className="flex items-center">
//                                     <HardDrive className="h-3 w-3 mr-1 text-gray-400" />
//                                     {node.tierInfo.requestsMemory} /{' '}
//                                     {node.tierInfo.limitsMemory}
//                                 </span>
//                                 <span className="text-gray-500">Max Pods:</span>
//                                 <span>{node.tierInfo.maxPod}</span>
//                             </>
//                         ) : (
//                             <>
//                                 <span className="text-gray-500">Tier:</span>
//                                 <span>No tier info</span>
//                             </>
//                         )}
//                         {node.expiresIn !== undefined && (
//                             <>
//                                 <span className="text-gray-500">
//                                     Expires in:
//                                 </span>
//                                 <span
//                                     className={getExpiryColor(node.expiresIn)}
//                                 >
//                                     {node.expiresIn} days
//                                 </span>
//                             </>
//                         )}
//                         <span className="text-gray-500">Created:</span>
//                         <span className="flex items-center">
//                             <Calendar className="h-3 w-3 mr-1 text-gray-400" />
//                             {new Date(node.createdAt).toLocaleDateString()}
//                         </span>
//                     </div>
//                     {/* {node.apiConfig && node.apiConfig.length > 0 && (
//                         <div className="mt-2 pt-2 border-t border-gray-100">
//                             <p className="text-xs text-gray-500">
//                                 Installed APIs: {node.apiConfig.length}
//                             </p>
//                         </div>
//                     )} */}
//                 </div>
//             ))}
//             <Link
//                 to="/node-tiers"
//                 className="flex items-center justify-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-primary/50 transition-all group"
//             >
//                 <PlusCircle className="h-6 w-6 mr-2 text-gray-400 group-hover:text-primary" />
//                 <p className="text-sm font-medium text-gray-600 group-hover:text-gray-900">
//                     Add New Node
//                 </p>
//             </Link>
//         </div>
//     );
// };
