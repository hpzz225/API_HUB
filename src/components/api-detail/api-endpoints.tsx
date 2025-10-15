// import { PlayCircle, Copy, CheckCircle2 } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// interface ApiEndpointsProps {
//   subdomains: string[];
//   handleTryApi: (subdomain: string) => void;
//   copyToClipboard: (text: string) => void;
//   copiedEndpoint: string | null;
// }

// export function ApiEndpoints({
//   subdomains,
//   handleTryApi,
//   copyToClipboard,
//   copiedEndpoint,
// }: ApiEndpointsProps) {
//   return (
//     <div className="rounded-lg border p-4">
//       <h2 className="text-xl font-semibold mb-4">API Endpoints</h2>
//       <div className="space-y-4">
//         {subdomains.map((subdomain, index) => (
//           <div
//             key={index}
//             className="flex flex-col items-center sm:items-start p-3 rounded-lg border bg-muted/30"
//           >
//             <div className="flex items-center gap-2 mb-2">
//               <Badge variant="outline" className="text-xs">
//                 Endpoint {index + 1}
//               </Badge>
//             </div>
//             <div className="flex items-center">
//               <div className="flex-1 w-full">
//                 <div className="bg-background rounded-md p-2 flex items-center justify-between overflow-x-auto w-full">
//                   <code className="text-sm whitespace-nowrap">
//                     https://{subdomain}
//                   </code>
//                   <Button
//                     variant="ghost"
//                     size="icon"
//                     className="h-8 w-8 ml-1 shrink-0"
//                     onClick={() => copyToClipboard(`https://${subdomain}`)}
//                   >
//                     {copiedEndpoint === `https://${subdomain}` ? (
//                       <CheckCircle2 className="h-4 w-4 text-green-500" />
//                     ) : (
//                       <Copy className="h-4 w-4" />
//                     )}
//                   </Button>
//                 </div>
//               </div>
//               <div className="shrink-0 w-full sm:w-auto">
//                 <Button
//                   variant="secondary"
//                   className="w-full"
//                   onClick={() => handleTryApi(subdomain)}
//                 >
//                   <PlayCircle className="h-4 w-4 mr-2" />
//                   Try API
//                 </Button>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
