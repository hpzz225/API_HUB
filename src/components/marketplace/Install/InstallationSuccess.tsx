// import { CheckCircle2, ExternalLink, ArrowRight } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Separator } from '@/components/ui/separator';
// import type { ApiSchemaType } from '@/validation/apiSchema';
// import type {
//     NodeSchemaType,
//     NodeTierResType,
// } from '@/validation/nodetierSchema';
// import { ScrollArea } from '@/components/ui/scroll-area';

// interface NodeWithTier extends NodeSchemaType {
//     tierInfo?: NodeTierResType['data'];
//     expiresIn?: number;
// }

// interface InstallationSuccessProps {
//     api: ApiSchemaType;
//     selectedNode: NodeWithTier | null;
//     onClose: () => void;
//     onViewNode?: () => void;
// }

// export function InstallationSuccess({
//     api,
//     selectedNode,
//     onClose,
//     onViewNode,
// }: InstallationSuccessProps) {
//     return (
//         <div className="flex flex-col h-full">
//             <ScrollArea className="flex-1">
//                 <div className="py-6 px-4 flex flex-col items-center">
//                     <div className="rounded-full bg-green-50 p-4 mb-6">
//                         <CheckCircle2 className="h-10 w-10 text-green-500" />
//                     </div>

//                     <h3 className="text-xl font-semibold mb-2">
//                         Installation Successful
//                     </h3>
//                     <p className="text-gray-500 mb-6 text-center">
//                         {api.name} has been successfully installed and is now
//                         ready to use
//                     </p>

//                     <Card className="w-full mb-6 border-green-100">
//                         <CardContent className="p-4">
//                             <div className="flex items-center justify-between mb-3">
//                                 <div className="flex items-center gap-2">
//                                     <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
//                                         <ArrowRight className="h-4 w-4 text-primary" />
//                                     </div>
//                                     <div>
//                                         <h4 className="font-medium">
//                                             Deployment Details
//                                         </h4>
//                                     </div>
//                                 </div>
//                                 <Badge
//                                     variant="outline"
//                                     className="bg-green-50 text-green-700 border-green-200"
//                                 >
//                                     Active
//                                 </Badge>
//                             </div>

//                             <Separator className="my-3" />

//                             <div className="grid grid-cols-2 gap-y-3 text-sm">
//                                 <div className="text-gray-500">API</div>
//                                 <div className="font-medium">{api.name}</div>

//                                 <div className="text-gray-500">Node</div>
//                                 <div className="font-medium">
//                                     {selectedNode?.name || 'Unknown'}
//                                 </div>

//                                 {selectedNode?.tierInfo && (
//                                     <>
//                                         <div className="text-gray-500">
//                                             Tier
//                                         </div>
//                                         <div className="font-medium">
//                                             {selectedNode.tierInfo.name}
//                                         </div>
//                                     </>
//                                 )}

//                                 <div className="text-gray-500">Status</div>
//                                 <div className="flex items-center">
//                                     <span className="h-2 w-2 rounded-full bg-green-500 mr-2"></span>
//                                     <span className="text-green-700">
//                                         Running
//                                     </span>
//                                 </div>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </div>
//             </ScrollArea>

//             <div className="shrink-0 px-4">
//                 <div className="flex gap-3 w-full">
//                     <Button
//                         variant="outline"
//                         className="flex-1"
//                         onClick={onClose}
//                     >
//                         Close
//                     </Button>
//                     {onViewNode && (
//                         <Button className="flex-1" onClick={onViewNode}>
//                             <ExternalLink className="h-4 w-4 mr-2" />
//                             View Node
//                         </Button>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }
