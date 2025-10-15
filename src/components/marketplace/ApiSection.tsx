// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Button } from '@/components/ui/button';
// import { Card } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import { ExternalLink, Star, Server } from 'lucide-react';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import type { ApiSchemaType } from '@/validation/apiSchema';
// import { useAuth } from '@/hooks/use-auth';
// import { InstallDialog } from './Install/InstallDialog';

// const ApiSection = ({ api }: { api: ApiSchemaType }) => {
//     const navigate = useNavigate();
//     const { state } = useAuth();
//     const { isAuthenticated } = state;

//     const [activeResponseTab, setActiveResponseTab] = useState('json');
//     const [openDialog, setOpenDialog] = useState(false);

//     const handleInstallClick = () => {
//         if (!isAuthenticated) {
//             navigate('/signin', {
//                 state: { redirect: window.location.pathname },
//             });
//             return;
//         }

//         setOpenDialog(true);
//     };

//     return (
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//             <div className="flex flex-col">
//                 <div className="flex items-start gap-6 mb-6">
//                     <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
//                         {api.logoUrl ? (
//                             <img
//                                 src={api.logoUrl || '/placeholder.svg'}
//                                 alt={api.name}
//                                 className="max-w-full max-h-full object-contain"
//                             />
//                         ) : (
//                             <div className="text-gray-400 text-xl font-bold">
//                                 {api.name.substring(0, 2).toUpperCase()}
//                             </div>
//                         )}
//                     </div>

//                     <div className="flex-1 min-w-0">
//                         <div className="flex items-center gap-2 mb-1">
//                             <h1 className="text-2xl font-bold truncate">
//                                 {api.name}
//                             </h1>
//                             {api.category && (
//                                 <Badge variant="outline" className="ml-2">
//                                     {api.category}
//                                 </Badge>
//                             )}
//                         </div>

//                         <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
//                             <div className="flex items-center">
//                                 <Star className="h-4 w-4 text-yellow-400 mr-1" />
//                                 <span>4.8</span>
//                             </div>
//                             <div>|</div>
//                             <div>50+ active users</div>
//                             {api.githubRepo && (
//                                 <>
//                                     <div>|</div>
//                                     <a
//                                         href={`https://github.com/${api.githubRepo}`}
//                                         target="_blank"
//                                         rel="noopener noreferrer"
//                                         className="flex items-center text-primary hover:underline"
//                                     >
//                                         GitHub{' '}
//                                         <ExternalLink className="h-3 w-3 ml-1" />
//                                     </a>
//                                 </>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//                 <div className="prose prose-sm max-w-none mb-6">
//                     <p>
//                         {api.description ||
//                             'No description available for this API.'}
//                     </p>
//                 </div>
//                 <div className="mt-auto">
//                     <Button
//                         size="lg"
//                         className="w-full sm:w-auto"
//                         onClick={handleInstallClick}
//                     >
//                         <Server className="h-4 w-4 mr-2" />
//                         Install to Node
//                     </Button>
//                     <InstallDialog
//                         api={api}
//                         open={openDialog}
//                         onClose={() => setOpenDialog(false)}
//                     />
//                 </div>
//             </div>

//             <Card className="overflow-hidden h-[250px]">
//                 <div className="bg-gray-100 px-4 py-2 border-b">
//                     <Tabs
//                         value={activeResponseTab}
//                         onValueChange={setActiveResponseTab}
//                         className="w-full"
//                     >
//                         <div className="flex items-center justify-between">
//                             <div className="text-sm font-medium">
//                                 Response Preview
//                             </div>
//                             <TabsList className="bg-gray-200 h-8">
//                                 <TabsTrigger
//                                     value="json"
//                                     className="text-xs h-6 px-3"
//                                 >
//                                     JSON
//                                 </TabsTrigger>
//                                 <TabsTrigger
//                                     value="xml"
//                                     className="text-xs h-6 px-3"
//                                 >
//                                     XML
//                                 </TabsTrigger>
//                                 <TabsTrigger
//                                     value="yaml"
//                                     className="text-xs h-6 px-3"
//                                 >
//                                     YAML
//                                 </TabsTrigger>
//                             </TabsList>
//                         </div>

//                         <TabsContent value="json" className="m-0 h-[250px]">
//                             <pre className="bg-gray-900 text-gray-100 p-4 text-sm overflow-y-auto h-[200px]">
//                                 {`{
//   "status": "success",
//   "message": "API request completed",
//   "data": {
//     "id": "${api.id}",
//     "name": "${api.name}",
//     "category": "${api.category || 'N/A'}",
//     "timestamp": "${new Date().toISOString()}"
//   }
// }`}
//                             </pre>
//                         </TabsContent>
//                         <TabsContent value="xml" className="m-0 h-[250px]">
//                             <pre className="bg-gray-900 text-gray-100 p-4 text-sm overflow-y-auto h-[200px]">
//                                 {`<?xml version="1.0" encoding="UTF-8"?>
// <response>
//   <status>success</status>
//   <message>API request completed</message>
//   <data>
//     <id>${api.id}</id>
//     <name>${api.name}</name>
//     <category>${api.category || 'N/A'}</category>
//     <timestamp>${new Date().toISOString()}</timestamp>
//   </data>
// </response>`}
//                             </pre>
//                         </TabsContent>
//                         <TabsContent value="yaml" className="m-0 h-[250px]">
//                             <pre className="bg-gray-900 text-gray-100 p-4 text-sm overflow-y-auto h-[200px]">
//                                 {`status: success
// message: API request completed
// data:
//   id: ${api.id}
//   name: ${api.name}
//   category: ${api.category || 'N/A'}
//   timestamp: ${new Date().toISOString()}`}
//                             </pre>
//                         </TabsContent>
//                     </Tabs>
//                 </div>
//             </Card>
//         </div>
//     );
// };

// export default ApiSection;
