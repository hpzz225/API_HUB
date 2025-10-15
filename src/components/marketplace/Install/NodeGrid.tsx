// import { Badge } from '@/components/ui/badge';
// import {
//     Tooltip,
//     TooltipContent,
//     TooltipProvider,
//     TooltipTrigger,
// } from '@/components/ui/tooltip';
// import { cn, getExpiryColor, getNodeStateColor } from '@/lib/utils';
// import { NodeWithTier } from '@/types';
// import { Calendar, Cpu, HardDrive, Info, PlusCircle } from 'lucide-react';
// import { Link } from 'react-router-dom';

// interface NodeGridProps {
//     nodes: NodeWithTier[];
//     selectedNode: NodeWithTier | null;
//     onSelect: (node: NodeWithTier) => void;
//     disabled: boolean;
// }

// export const NodeGrid = ({
//     nodes,
//     selectedNode,
//     onSelect,
//     disabled,
// }: NodeGridProps) => {
//     return (
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             {nodes.map((node) => (
//                 <div
//                     key={node.id}
//                     onClick={disabled ? undefined : () => onSelect(node)}
//                     className={cn(
//                         'flex flex-col p-4 rounded-lg border-2 transition-all cursor-pointer',
//                         selectedNode?.id === node.id
//                             ? 'border-primary bg-primary/5'
//                             : 'border-border hover:border-primary/50',
//                         disabled && 'opacity-70 cursor-not-allowed'
//                     )}
//                 >
//                     <div className="flex items-center mb-3">
//                         <div>
//                             <h3 className="font-medium">{node.name}</h3>
//                             <p className="text-xs text-gray-500">
//                                 ID: {node.id.substring(0, 8)}...
//                             </p>
//                         </div>
//                         <Badge
//                             className={cn(
//                                 'ml-auto',
//                                 getNodeStateColor(node.state)
//                             )}
//                         >
//                             {node.state}
//                         </Badge>
//                     </div>
//                     <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mt-1">
//                         {node.tierInfo ? (
//                             <>
//                                 <div className="text-gray-500">Tier:</div>
//                                 <div className="font-medium">
//                                     {node.tierInfo.name}
//                                 </div>
//                                 <TooltipProvider>
//                                     <Tooltip>
//                                         <TooltipTrigger asChild>
//                                             <div className="text-gray-500 flex items-center">
//                                                 CPU:{' '}
//                                                 <Info className="h-3 w-3 ml-1 text-gray-400" />
//                                             </div>
//                                         </TooltipTrigger>
//                                         <TooltipContent>
//                                             <p>CPU allocation for this node</p>
//                                         </TooltipContent>
//                                     </Tooltip>
//                                 </TooltipProvider>
//                                 <div className="flex items-center">
//                                     <Cpu className="h-3 w-3 mr-1 text-gray-400" />
//                                     {node.tierInfo.requestsCpu} /{' '}
//                                     {node.tierInfo.limitsCpu}
//                                 </div>
//                                 <TooltipProvider>
//                                     <Tooltip>
//                                         <TooltipTrigger asChild>
//                                             <div className="text-gray-500 flex items-center">
//                                                 Memory:{' '}
//                                                 <Info className="h-3 w-3 ml-1 text-gray-400" />
//                                             </div>
//                                         </TooltipTrigger>
//                                         <TooltipContent>
//                                             <p>
//                                                 Memory allocation for this node
//                                             </p>
//                                         </TooltipContent>
//                                     </Tooltip>
//                                 </TooltipProvider>
//                                 <div className="flex items-center">
//                                     <HardDrive className="h-3 w-3 mr-1 text-gray-400" />
//                                     {node.tierInfo.requestsMemory} /{' '}
//                                     {node.tierInfo.limitsMemory}
//                                 </div>
//                                 <div className="text-gray-500">Max Pods:</div>
//                                 <div>{node.tierInfo.maxPod}</div>
//                             </>
//                         ) : (
//                             <>
//                                 <div className="text-gray-500">Tier:</div>
//                                 <div className="text-gray-500">
//                                     No tier info
//                                 </div>
//                             </>
//                         )}
//                         {node.expiresIn !== undefined && (
//                             <>
//                                 <div className="text-gray-500">Expires in:</div>
//                                 <div className={getExpiryColor(node.expiresIn)}>
//                                     {node.expiresIn} days
//                                 </div>
//                             </>
//                         )}
//                         <div className="text-gray-500">Created:</div>
//                         <div className="flex items-center">
//                             <Calendar className="h-3 w-3 mr-1 text-gray-400" />
//                             {new Date(node.createdAt).toLocaleDateString()}
//                         </div>
//                     </div>
//                     {/* {node.apiConfig && node.apiConfig.length > 0 && (
//                         <div className="mt-3 pt-3 border-t border-gray-100">
//                             <p className="text-xs text-gray-500">
//                                 Installed APIs: {node.apiConfig.length}
//                             </p>
//                         </div>
//                     )} */}
//                 </div>
//             ))}
//             <Link
//                 to="/node-tiers"
//                 className="flex flex-col items-center justify-center p-6 rounded-lg border-2 border-dashed border-gray-300 hover:border-primary/50 transition-all group"
//             >
//                 <PlusCircle className="h-8 w-8 mb-2 text-gray-400 group-hover:text-primary" />
//                 <p className="text-sm font-medium text-gray-600 group-hover:text-gray-900">
//                     Add New Node
//                 </p>
//                 <p className="text-xs text-gray-500 mt-1 text-center">
//                     Create a new node to deploy more APIs
//                 </p>
//             </Link>
//         </div>
//     );
// };
