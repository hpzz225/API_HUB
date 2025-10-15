// 'use client';

// import { AlertCircle, XCircle, RefreshCw, HelpCircle } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
// import { Separator } from '@/components/ui/separator';
// import {
//     Accordion,
//     AccordionContent,
//     AccordionItem,
//     AccordionTrigger,
// } from '@/components/ui/accordion';
// import type { ApiSchemaType } from '@/validation/apiSchema';
// import { ScrollArea } from '@/components/ui/scroll-area';

// interface InstallationErrorProps {
//     api: ApiSchemaType;
//     errorMessage?: string;
//     onRetry: () => void;
//     onClose: () => void;
//     onContactSupport?: () => void;
// }

// export function InstallationError({
//     api,
//     errorMessage = 'Failed to install API',
//     onRetry,
//     onClose,
//     onContactSupport,
// }: InstallationErrorProps) {
//     return (
//         <div className="flex flex-col h-full">
//             <ScrollArea className="flex-1">
//                 <div className="py-6 px-4">
//                     <div className="flex flex-col items-center mb-6">
//                         <div className="rounded-full bg-red-50 p-4 mb-4">
//                             <XCircle className="h-10 w-10 text-red-500" />
//                         </div>
//                         <h3 className="text-xl font-semibold mb-2">
//                             Installation Failed
//                         </h3>
//                         <p className="text-gray-500 text-center">
//                             We encountered an error while installing {api.name}
//                         </p>
//                     </div>

//                     <Alert variant="destructive" className="mb-6">
//                         <AlertCircle className="h-4 w-4" />
//                         <AlertTitle>Error Details</AlertTitle>
//                         <AlertDescription>{errorMessage}</AlertDescription>
//                     </Alert>

//                     <Accordion type="single" collapsible className="mb-6">
//                         <AccordionItem value="troubleshooting">
//                             <AccordionTrigger>
//                                 <div className="flex items-center">
//                                     <HelpCircle className="h-4 w-4 mr-2" />
//                                     Troubleshooting Steps
//                                 </div>
//                             </AccordionTrigger>
//                             <AccordionContent>
//                                 <div className="space-y-3 text-sm">
//                                     <p>Here are some steps you can try:</p>
//                                     <ol className="list-decimal pl-5 space-y-2">
//                                         <li>
//                                             Check if your node has sufficient
//                                             resources available
//                                         </li>
//                                         <li>
//                                             Verify that your node is in the
//                                             "Active" state
//                                         </li>
//                                         <li>
//                                             Ensure your account has the
//                                             necessary permissions
//                                         </li>
//                                         <li>
//                                             Try installing to a different node
//                                         </li>
//                                         <li>
//                                             If the problem persists, contact
//                                             support
//                                         </li>
//                                     </ol>
//                                 </div>
//                             </AccordionContent>
//                         </AccordionItem>
//                     </Accordion>
//                 </div>
//             </ScrollArea>

//             <div className="shrink-0  px-4">
//                 <Separator className="mb-6" />
//                 <div className="flex flex-col sm:flex-row gap-3">
//                     <Button
//                         variant="outline"
//                         onClick={onClose}
//                         className="sm:flex-1"
//                     >
//                         Cancel
//                     </Button>
//                     <Button
//                         variant="default"
//                         onClick={onRetry}
//                         className="sm:flex-1"
//                     >
//                         <RefreshCw className="h-4 w-4 mr-2" />
//                         Try Again
//                     </Button>
//                     {onContactSupport && (
//                         <Button
//                             variant="secondary"
//                             onClick={onContactSupport}
//                             className="sm:flex-1"
//                         >
//                             <HelpCircle className="h-4 w-4 mr-2" />
//                             Contact Support
//                         </Button>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// }
