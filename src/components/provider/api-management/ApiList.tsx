// // import { useState, useEffect } from 'react';
// // import { useSelector } from 'react-redux';
// // import { Button } from '@/components/ui/button';
// // import { Card, CardContent } from '@/components/ui/card';
// // import { Input } from '@/components/ui/input';
// // import {
// //     Table,
// //     TableBody,
// //     TableCell,
// //     TableHead,
// //     TableHeader,
// //     TableRow,
// // } from '@/components/ui/table';
// // import {
// //     DropdownMenu,
// //     DropdownMenuContent,
// //     DropdownMenuItem,
// //     DropdownMenuLabel,
// //     DropdownMenuSeparator,
// //     DropdownMenuTrigger,
// // } from '@/components/ui/dropdown-menu';
// // import { Badge } from '@/components/ui/badge';
// // import {
// //     Search,
// //     Plus,
// //     MoreVertical,
// //     Edit,
// //     Trash,
// //     Grid,
// //     List,
// //     ArrowUpDown,
// //     ChevronDown,
// //     Box,
// //     Server,
// // } from 'lucide-react';
// // import { LoadingSpinner } from '@/components/customs/loading-spinner';
// // import { RootState } from '@/store/store';
// // import ApiDetailModal from '@/pages/provider/apidetail/ProviderApiDetail';
// // import { useNavigate } from 'react-router-dom';

// // interface ApiItem {
// //     id: string;
// //     name: string;
// //     githubRepo: string;
// //     state: string;
// //     submittedAt: string;
// //     description: string;
// //     approvalNotes: string | null;
// //     category: string | null;
// //     tags: string[] | null;
// // }

// // export default function ApisList() {
// //     const [loading, setLoading] = useState(true);
// //     const [apis, setApis] = useState<ApiItem[]>([]);
// //     const [searchQuery, setSearchQuery] = useState('');
// //     const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
// //     const [error, setError] = useState<string | null>(null);
// //     const navigate = useNavigate();
// //     const token = useSelector((state: RootState) => state.auth.token);

// //     useEffect(() => {
// //         const fetchApiList = async () => {
// //             setLoading(true);
// //             try {
// //                 const response = await fetch(
// //                     'https://apihub-official.duckdns.org/api/apiservice/my-apis',
// //                     {
// //                         method: 'GET',
// //                         headers: {
// //                             Accept: '*/*',
// //                             Authorization: `Bearer ${token}`,
// //                         },
// //                     }
// //                 );

// //                 if (!response.ok) {
// //                     throw new Error(`HTTP error! status: ${response.status}`);
// //                 }

// //                 const data = await response.json();
// //                 setApis(data.data);
// //                 setLoading(false);
// //             } catch (err) {
// //                 console.error('Error fetching API list:', err);
// //                 setError('Failed to load APIs. Please try again later.');
// //                 setLoading(false);
// //             }
// //         };

// //         fetchApiList();
// //     }, [token]);

// //     const filteredApis = apis.filter(
// //         (api) =>
// //             api.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
// //             api.description.toLowerCase().includes(searchQuery.toLowerCase())
// //     );

// //     const getStatusColor = (state: string) => {
// //         switch (state.toLowerCase()) {
// //             case 'active':
// //                 return 'bg-green-100 text-green-800';
// //             case 'inactive':
// //                 return 'bg-yellow-100 text-yellow-800';
// //             case 'draft':
// //                 return 'bg-gray-100 text-gray-800';
// //             default:
// //                 return 'bg-gray-100 text-gray-800';
// //         }
// //     };

// //     if (loading) {
// //         return (
// //             <div className="flex justify-center items-center h-64">
// //                 <LoadingSpinner />
// //             </div>
// //         );
// //     }

// //     if (error) {
// //         return (
// //             <div className="flex justify-center items-center h-64">
// //                 <p className="text-red-500">{error}</p>
// //             </div>
// //         );
// //     }

// //     return (
// //         <div className="space-y-6">
// //             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// //                 <div className="relative w-full sm:w-80">
// //                     <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
// //                     <Input
// //                         placeholder="Search APIs..."
// //                         className="pl-10"
// //                         value={searchQuery}
// //                         onChange={(e) => setSearchQuery(e.target.value)}
// //                     />
// //                 </div>
// //                 <div className="flex items-center gap-2 w-full sm:w-auto">
// //                     <div className="flex items-center border rounded-md overflow-hidden">
// //                         <Button
// //                             variant="ghost"
// //                             size="sm"
// //                             className={`rounded-none px-3 ${
// //                                 viewMode === 'grid' ? 'bg-muted' : ''
// //                             }`}
// //                             onClick={() => setViewMode('grid')}
// //                         >
// //                             <Grid className="h-4 w-4" />
// //                         </Button>
// //                         <Button
// //                             variant="ghost"
// //                             size="sm"
// //                             className={`rounded-none px-3 ${
// //                                 viewMode === 'list' ? 'bg-muted' : ''
// //                             }`}
// //                             onClick={() => setViewMode('list')}
// //                         >
// //                             <List className="h-4 w-4" />
// //                         </Button>
// //                     </div>
// //                     <DropdownMenu>
// //                         <DropdownMenuTrigger asChild>
// //                             <Button className="bg-primary text-white hover:bg-primary/90">
// //                                 <Plus className="h-4 w-4 mr-2" />
// //                                 Add New
// //                                 <ChevronDown className="h-4 w-4 ml-2" />
// //                             </Button>
// //                         </DropdownMenuTrigger>
// //                         <DropdownMenuContent align="end" className="w-56">
// //                             <DropdownMenuLabel>Create New</DropdownMenuLabel>
// //                             <DropdownMenuSeparator />
// //                             <DropdownMenuItem
// //                                 onClick={() => navigate('/provider/new')}
// //                             >
// //                                 <Box className="h-4 w-4 mr-2" />
// //                                 <span>New API Service</span>
// //                             </DropdownMenuItem>

// //                             <DropdownMenuItem>
// //                                 <Server className="h-4 w-4 mr-2" />
// //                                 <span>Rent Demo Node</span>
// //                             </DropdownMenuItem>
// //                         </DropdownMenuContent>
// //                     </DropdownMenu>
// //                 </div>
// //             </div>

// //             {filteredApis.length === 0 ? (
// //                 <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg border border-dashed border-gray-300">
// //                     <div className="text-center">
// //                         <p className="text-lg font-medium text-gray-900">
// //                             No APIs found
// //                         </p>
// //                         <p className="text-sm text-gray-500 mt-1">
// //                             {searchQuery
// //                                 ? 'Try a different search term'
// //                                 : 'Create your first API to get started'}
// //                         </p>
// //                         {!searchQuery && (
// //                             <Button className="mt-4">
// //                                 <Plus className="h-4 w-4 mr-2" /> Create API
// //                             </Button>
// //                         )}
// //                     </div>
// //                 </div>
// //             ) : viewMode === 'grid' ? (
// //                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
// //                     {filteredApis.map((api) => (
// //                         <Card key={api.id} className="overflow-hidden">
// //                             <CardContent className="p-0">
// //                                 <div className="p-6">
// //                                     <div className="flex justify-between items-start">
// //                                         <div>
// //                                             <h3 className="font-medium text-lg">
// //                                                 {api.name}
// //                                             </h3>
// //                                             <p className="text-sm text-muted-foreground mt-1">
// //                                                 {api.description}
// //                                             </p>
// //                                         </div>
// //                                         <DropdownMenu>
// //                                             <DropdownMenuTrigger asChild>
// //                                                 <Button
// //                                                     variant="ghost"
// //                                                     size="icon"
// //                                                     className="h-8 w-8"
// //                                                 >
// //                                                     <MoreVertical className="h-4 w-4" />
// //                                                 </Button>
// //                                             </DropdownMenuTrigger>
// //                                             <DropdownMenuContent align="end">
// //                                                 <DropdownMenuItem
// //                                                     onSelect={(e) =>
// //                                                         e.preventDefault()
// //                                                     }
// //                                                 >
// //                                                     <ApiDetailModal
// //                                                         apiId={api.id}
// //                                                     />
// //                                                 </DropdownMenuItem>
// //                                                 <DropdownMenuItem>
// //                                                     <Edit className="h-4 w-4 mr-2" />{' '}
// //                                                     Edit
// //                                                 </DropdownMenuItem>
// //                                                 <DropdownMenuItem className="text-red-600">
// //                                                     <Trash className="h-4 w-4 mr-2" />{' '}
// //                                                     Delete
// //                                                 </DropdownMenuItem>
// //                                             </DropdownMenuContent>
// //                                         </DropdownMenu>
// //                                     </div>
// //                                     <div className="flex items-center gap-2 mt-4">
// //                                         <Badge
// //                                             variant="outline"
// //                                             className={getStatusColor(
// //                                                 api.state
// //                                             )}
// //                                         >
// //                                             {api.state.charAt(0).toUpperCase() +
// //                                                 api.state.slice(1)}
// //                                         </Badge>
// //                                         {api.category && (
// //                                             <Badge variant="outline">
// //                                                 {api.category}
// //                                             </Badge>
// //                                         )}
// //                                     </div>
// //                                 </div>
// //                                 <div className="bg-muted p-4 flex justify-between items-center text-sm">
// //                                     <span>{api.githubRepo}</span>
// //                                     <span>Submitted: {api.submittedAt}</span>
// //                                 </div>
// //                             </CardContent>
// //                         </Card>
// //                     ))}
// //                 </div>
// //             ) : (
// //                 <div className="border rounded-md overflow-hidden">
// //                     <Table>
// //                         <TableHeader>
// //                             <TableRow>
// //                                 <TableHead className="w-[300px]">
// //                                     <Button
// //                                         variant="ghost"
// //                                         className="p-0 font-medium flex items-center"
// //                                     >
// //                                         Name{' '}
// //                                         <ArrowUpDown className="ml-2 h-4 w-4" />
// //                                     </Button>
// //                                 </TableHead>
// //                                 <TableHead>State</TableHead>
// //                                 <TableHead>Github Repo</TableHead>
// //                                 <TableHead>Submitted At</TableHead>
// //                                 <TableHead className="w-[100px]"></TableHead>
// //                             </TableRow>
// //                         </TableHeader>
// //                         <TableBody>
// //                             {filteredApis.map((api) => (
// //                                 <TableRow key={api.id}>
// //                                     <TableCell>
// //                                         <div>
// //                                             <p className="font-medium">
// //                                                 {api.name}
// //                                             </p>
// //                                             <p className="text-sm text-muted-foreground">
// //                                                 {api.description}
// //                                             </p>
// //                                         </div>
// //                                     </TableCell>
// //                                     <TableCell>
// //                                         <Badge
// //                                             variant="outline"
// //                                             className={getStatusColor(
// //                                                 api.state
// //                                             )}
// //                                         >
// //                                             {api.state.charAt(0).toUpperCase() +
// //                                                 api.state.slice(1)}
// //                                         </Badge>
// //                                     </TableCell>
// //                                     <TableCell>{api.githubRepo}</TableCell>
// //                                     <TableCell>{api.submittedAt}</TableCell>
// //                                     <TableCell>
// //                                         <DropdownMenu>
// //                                             <DropdownMenuTrigger asChild>
// //                                                 <Button
// //                                                     variant="ghost"
// //                                                     size="icon"
// //                                                     className="h-8 w-8"
// //                                                 >
// //                                                     <MoreVertical className="h-4 w-4" />
// //                                                 </Button>
// //                                             </DropdownMenuTrigger>
// //                                             <DropdownMenuContent align="end">
// //                                                 <DropdownMenuItem
// //                                                     onSelect={(e) =>
// //                                                         e.preventDefault()
// //                                                     }
// //                                                 >
// //                                                     View
// //                                                     <ApiDetailModal
// //                                                         apiId={api.id}
// //                                                     />
// //                                                 </DropdownMenuItem>
// //                                                 <DropdownMenuItem>
// //                                                     <Edit className="h-4 w-4 mr-2" />{' '}
// //                                                     Edit
// //                                                 </DropdownMenuItem>
// //                                                 <DropdownMenuItem className="text-red-600">
// //                                                     <Trash className="h-4 w-4 mr-2" />{' '}
// //                                                     Delete
// //                                                 </DropdownMenuItem>
// //                                             </DropdownMenuContent>
// //                                         </DropdownMenu>
// //                                     </TableCell>
// //                                 </TableRow>
// //                             ))}
// //                         </TableBody>
// //                     </Table>
// //                 </div>
// //             )}
// //         </div>
// //     );
// // }

// import { useState, useEffect } from "react";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Badge } from "@/components/ui/badge";
// import {
//   Search,
//   MoreVertical,
//   Edit,
//   Trash,
//   Grid,
//   List,
//   ArrowUpDown,
//   Eye,
//   Calendar,
//   Tag,
//   Github,
//   Plus,
//   AlertCircle,
//   RefreshCw,
//   Clock,
//   Filter,
// } from "lucide-react";
// import type { RootState } from "@/store/store";
// import { Skeleton } from "@/components/ui/skeleton";
// import { Avatar } from "@/components/ui/avatar";

// import { toast } from "@/hooks/use-toast";

// interface ApiItem {
//   id: string;
//   name: string;
//   logoUrl: string;
//   githubRepo: string;
//   branch: string;
//   state: string;
//   submittedAt: string;
//   description: string;
//   documentation: string;
//   approvalNotes: string | null;
//   category: string;
//   tags: string[];
//   ownerId: string;
//   updatedAt: string;
//   createdAt: string;
//   isDeleted: boolean;
// }

// export default function ApisList() {
//   const [loading, setLoading] = useState(true);
//   const [apis, setApis] = useState<ApiItem[]>([]);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
//   const [statusFilter, setStatusFilter] = useState<string>("all");
//   const [error, setError] = useState<string | null>(null);
//   const [refreshing, setRefreshing] = useState(false);
//   const navigate = useNavigate();
//   const token = useSelector((state: RootState) => state.auth.token);

//   const fetchApiList = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch(
//         "https://apihub-official.duckdns.org/api/me/apis",
//         {
//           method: "GET",
//           headers: {
//             Accept: "*/*",
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const data = await response.json();
//       setApis(data.data);
//       setError(null);
//     } catch (err) {
//       console.error("Error fetching API list:", err);
//       setError("Failed to load APIs. Please try again later.");
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   useEffect(() => {
//     fetchApiList();
//   }, [token]);

//   const handleRefresh = () => {
//     setRefreshing(true);
//     fetchApiList();
//   };

//   const filteredApis = apis.filter((api) => {
//     const matchesSearch =
//       api.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       api.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       api.githubRepo.toLowerCase().includes(searchQuery.toLowerCase());

//     const matchesStatus =
//       statusFilter === "all" ||
//       api.state.toLowerCase() === statusFilter.toLowerCase();

//     return matchesSearch && matchesStatus;
//   });

//   const getStatusColor = (state: string) => {
//     switch (state.toLowerCase()) {
//       case "active":
//         return "bg-green-100 text-green-800 border-green-200";
//       case "submitted":
//         return "bg-blue-100 text-blue-800 border-blue-200";
//       case "pending":
//         return "bg-yellow-100 text-yellow-800 border-yellow-200";
//       case "draft":
//         return "bg-gray-100 text-gray-800 border-gray-200";
//       case "rejected":
//         return "bg-red-100 text-red-800 border-red-200";
//       default:
//         return "bg-gray-100 text-gray-800 border-gray-200";
//     }
//   };

//   const formatDate = (dateString: string) => {
//     const date = new Date(dateString);
//     return new Intl.DateTimeFormat("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     }).format(date);
//   };

//   const handleViewDetails = (apiId: string) => {
//     navigate(`/provider/apis/${apiId}`);
//   };

//   const handleEditApi = (apiId: string) => {
//     navigate(`/api-management/apis/${apiId}/edit`);
//   };

//   const handleDeleteApi = async (apiId: string, apiName: string) => {
//     if (
//       window.confirm(
//         `Are you sure you want to delete "${apiName}"? This action cannot be undone.`
//       )
//     ) {
//       try {
//         // Implement your delete API call here
//         // const response = await fetch(`https://apihub-official.duckdns.org/api/apiservice/${apiId}`, {
//         //   method: 'DELETE',
//         //   headers: {
//         //     Authorization: `Bearer ${token}`,
//         //   },
//         // });

//         // if (!response.ok) throw new Error('Failed to delete API');

//         // Remove from local state
//         setApis(apis.filter((api) => api.id !== apiId));

//         toast({
//           title: "API deleted",
//           description: `"${apiName}" has been successfully deleted.`,
//         });
//       } catch (error) {
//         console.error("Error deleting API:", error);
//         toast({
//           variant: "destructive",
//           title: "Error",
//           description: "Failed to delete API. Please try again.",
//         });
//       }
//     }
//   };

//   const getUniqueStatuses = () => {
//     const statuses = new Set<string>();
//     apis.forEach((api) => statuses.add(api.state.toLowerCase()));
//     return Array.from(statuses);
//   };

//   if (loading && !refreshing) {
//     return (
//       <div className="space-y-6">
//         <div className="flex justify-between items-center">
//           <Skeleton className="h-10 w-80" />
//           <div className="flex gap-2">
//             <Skeleton className="h-10 w-20" />
//             <Skeleton className="h-10 w-32" />
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {[1, 2, 3, 4, 5, 6].map((i) => (
//             <Card key={i} className="overflow-hidden">
//               <CardContent className="p-6">
//                 <div className="flex justify-between items-start">
//                   <div className="space-y-2">
//                     <Skeleton className="h-6 w-40" />
//                     <Skeleton className="h-4 w-full" />
//                     <Skeleton className="h-4 w-3/4" />
//                   </div>
//                   <Skeleton className="h-8 w-8 rounded-full" />
//                 </div>
//                 <div className="flex gap-2 mt-4">
//                   <Skeleton className="h-6 w-16" />
//                   <Skeleton className="h-6 w-20" />
//                 </div>
//               </CardContent>
//               <div className="bg-muted p-4">
//                 <Skeleton className="h-4 w-full" />
//               </div>
//             </Card>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="flex flex-col items-center justify-center h-64 bg-red-50 rounded-lg border border-red-200 p-6">
//         <div className="text-center">
//           <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
//           <p className="text-lg font-medium text-red-800 mb-2">{error}</p>
//           <p className="text-sm text-red-600 mb-4">
//             There was a problem connecting to the server. Please check your
//             connection and try again.
//           </p>
//           <Button
//             variant="outline"
//             onClick={() => fetchApiList()}
//             className="border-red-300 text-red-700 hover:bg-red-50"
//           >
//             <RefreshCw className="mr-2 h-4 w-4" />
//             Retry
//           </Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* <div className="flex flex-col space-y-4">
//                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//                     <h1 className="text-2xl font-bold">My API Services</h1>
//                     <Button onClick={() => navigate('/api-management/new')}>
//                         <Plus className="mr-2 h-4 w-4" />
//                         Create New API
//                     </Button>
//                 </div>
//                 <p className="text-muted-foreground">
//                     Manage your API services and monitor their status.
//                 </p>
//             </div> */}

//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2">
//         <div className="relative w-full sm:w-80">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
//           <Input
//             placeholder="Search APIs..."
//             className="pl-10"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>
//         <div className="flex items-center gap-2 w-full sm:w-auto">
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="outline" size="sm" className="h-10">
//                 <Filter className="h-4 w-4 mr-2" />
//                 {statusFilter === "all"
//                   ? "All Statuses"
//                   : statusFilter.charAt(0).toUpperCase() +
//                     statusFilter.slice(1)}
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent>
//               <DropdownMenuItem onClick={() => setStatusFilter("all")}>
//                 All Statuses
//               </DropdownMenuItem>
//               <DropdownMenuSeparator />
//               {getUniqueStatuses().map((status) => (
//                 <DropdownMenuItem
//                   key={status}
//                   onClick={() => setStatusFilter(status)}
//                 >
//                   {status.charAt(0).toUpperCase() + status.slice(1)}
//                 </DropdownMenuItem>
//               ))}
//             </DropdownMenuContent>
//           </DropdownMenu>

//           <Button
//             variant="outline"
//             size="sm"
//             className="h-10"
//             onClick={handleRefresh}
//             disabled={refreshing}
//           >
//             {refreshing ? (
//               <RefreshCw className="h-4 w-4 animate-spin" />
//             ) : (
//               <RefreshCw className="h-4 w-4" />
//             )}
//           </Button>

//           <div className="flex items-center border rounded-md overflow-hidden">
//             <Button
//               variant="ghost"
//               size="sm"
//               className={`rounded-none px-3 ${
//                 viewMode === "grid" ? "bg-muted" : ""
//               }`}
//               onClick={() => setViewMode("grid")}
//             >
//               <Grid className="h-4 w-4" />
//             </Button>
//             <Button
//               variant="ghost"
//               size="sm"
//               className={`rounded-none px-3 ${
//                 viewMode === "list" ? "bg-muted" : ""
//               }`}
//               onClick={() => setViewMode("list")}
//             >
//               <List className="h-4 w-4" />
//             </Button>
//           </div>
//         </div>
//       </div>

//       {filteredApis.length === 0 ? (
//         <div className="flex flex-col items-center justify-center h-64 bg-gray-50 rounded-lg border border-dashed border-gray-300">
//           <div className="text-center">
//             <p className="text-lg font-medium text-gray-900">No APIs found</p>
//             <p className="text-sm text-gray-500 mt-1">
//               {searchQuery || statusFilter !== "all"
//                 ? "Try different search terms or filters"
//                 : "Create your first API to get started"}
//             </p>
//             {!searchQuery && statusFilter === "all" && (
//               <Button
//                 className="mt-4"
//                 onClick={() => navigate("/api-management/new")}
//               >
//                 <Plus className="mr-2 h-4 w-4" />
//                 Create API
//               </Button>
//             )}
//           </div>
//         </div>
//       ) : viewMode === "grid" ? (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {filteredApis.map((api) => (
//             <Card
//               key={api.id}
//               className="overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200"
//             >
//               <CardHeader className="p-4 pb-0">
//                 <div className="flex justify-between items-start">
//                   <div className="flex items-start gap-3">
//                     <Avatar className="h-12 w-12 rounded-md border">
//                       {api.logoUrl ? (
//                         <img
//                           src={api.logoUrl || "/placeholder.svg"}
//                           alt={`${api.name} logo`}
//                           className="object-cover"
//                         />
//                       ) : (
//                         <div className="bg-primary/10 h-full w-full flex items-center justify-center text-primary font-medium">
//                           {api.name.substring(0, 2).toUpperCase()}
//                         </div>
//                       )}
//                     </Avatar>
//                     <div>
//                       <CardTitle className="text-lg line-clamp-1">
//                         {api.name}
//                       </CardTitle>
//                       <p className="text-sm text-muted-foreground mt-1">
//                         <Github className="h-3.5 w-3.5 inline mr-1" />
//                         <span className="align-middle">{api.githubRepo}</span>
//                       </p>
//                     </div>
//                   </div>
//                   <DropdownMenu>
//                     <DropdownMenuTrigger asChild>
//                       <Button variant="ghost" size="icon" className="h-8 w-8">
//                         <MoreVertical className="h-4 w-4" />
//                       </Button>
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent align="end">
//                       <DropdownMenuItem
//                         onClick={() => handleViewDetails(api.id)}
//                       >
//                         <Eye className="h-4 w-4 mr-2" /> View Details
//                       </DropdownMenuItem>
//                       <DropdownMenuItem onClick={() => handleEditApi(api.id)}>
//                         <Edit className="h-4 w-4 mr-2" /> Edit
//                       </DropdownMenuItem>
//                       <DropdownMenuSeparator />
//                       <DropdownMenuItem
//                         className="text-red-600"
//                         onClick={() => handleDeleteApi(api.id, api.name)}
//                       >
//                         <Trash className="h-4 w-4 mr-2" /> Delete
//                       </DropdownMenuItem>
//                     </DropdownMenuContent>
//                   </DropdownMenu>
//                 </div>
//               </CardHeader>
//               <CardContent className="p-4 pt-3 flex-grow">
//                 <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
//                   {api.description}
//                 </p>
//                 <div className="flex flex-wrap items-center gap-2">
//                   <Badge
//                     variant="outline"
//                     className={getStatusColor(api.state)}
//                   >
//                     {api.state.charAt(0).toUpperCase() + api.state.slice(1)}
//                   </Badge>
//                   {/* {api.tags && api.tags.length > 0 && (
//                                         <div className="flex gap-1 flex-wrap">
//                                             {api.tags
//                                                 .slice(0, 2)
//                                                 .map((tag, index) => (
//                                                     <Badge
//                                                         key={index}
//                                                         variant="secondary"
//                                                         className="text-xs"
//                                                     >
//                                                         {tag}
//                                                     </Badge>
//                                                 ))}
//                                             {api.tags.length > 2 && (
//                                                 <Badge
//                                                     variant="secondary"
//                                                     className="text-xs"
//                                                 >
//                                                     +{api.tags.length - 2}
//                                                 </Badge>
//                                             )}
//                                         </div>
//                                     )} */}
//                 </div>
//               </CardContent>
//               <CardFooter className="bg-muted p-4 flex justify-between items-center text-sm border-t">
//                 <div className="flex items-center text-muted-foreground">
//                   <Clock className="h-3.5 w-3.5 mr-1.5" />
//                   <span>{formatDate(api.submittedAt)}</span>
//                 </div>
//                 <Button
//                   variant="outline"
//                   size="sm"
//                   onClick={() => handleViewDetails(api.id)}
//                 >
//                   View Details
//                 </Button>
//               </CardFooter>
//             </Card>
//           ))}
//         </div>
//       ) : (
//         <div className="border rounded-md overflow-hidden">
//           <Table>
//             <TableHeader>
//               <TableRow>
//                 <TableHead className="w-[300px]">
//                   <Button
//                     variant="ghost"
//                     className="p-0 font-medium flex items-center"
//                   >
//                     Name <ArrowUpDown className="ml-2 h-4 w-4" />
//                   </Button>
//                 </TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>
//                   <div className="flex items-center">
//                     <Tag className="h-4 w-4 mr-2" />
//                     Category/Tags
//                   </div>
//                 </TableHead>
//                 <TableHead>
//                   <div className="flex items-center">
//                     <Github className="h-4 w-4 mr-2" />
//                     Repository
//                   </div>
//                 </TableHead>
//                 <TableHead>
//                   <div className="flex items-center">
//                     <Calendar className="h-4 w-4 mr-2" />
//                     Submitted
//                   </div>
//                 </TableHead>
//                 <TableHead className="w-[120px]"></TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {filteredApis.map((api) => (
//                 <TableRow key={api.id} className="hover:bg-muted/50">
//                   <TableCell>
//                     <div className="flex items-center gap-3">
//                       <Avatar className="h-9 w-9 rounded-md border">
//                         {api.logoUrl ? (
//                           <img
//                             src={api.logoUrl || "/placeholder.svg"}
//                             alt={`${api.name} logo`}
//                             className="object-cover"
//                           />
//                         ) : (
//                           <div className="bg-primary/10 h-full w-full flex items-center justify-center text-primary font-medium text-xs">
//                             {api.name.substring(0, 2).toUpperCase()}
//                           </div>
//                         )}
//                       </Avatar>
//                       <div>
//                         <p className="font-medium">{api.name}</p>
//                         <p className="text-xs text-muted-foreground line-clamp-1 max-w-[200px]">
//                           {api.description}
//                         </p>
//                       </div>
//                     </div>
//                   </TableCell>
//                   <TableCell>
//                     <Badge
//                       variant="outline"
//                       className={getStatusColor(api.state)}
//                     >
//                       {api.state.charAt(0).toUpperCase() + api.state.slice(1)}
//                     </Badge>
//                   </TableCell>
//                   <TableCell>
//                     {api.tags && api.tags.length > 0 ? (
//                       <div className="flex gap-1 flex-wrap">
//                         {api.tags.slice(0, 2).map((tag, index) => (
//                           <Badge
//                             key={index}
//                             variant="secondary"
//                             className="text-xs"
//                           >
//                             {tag}
//                           </Badge>
//                         ))}
//                         {api.tags.length > 2 && (
//                           <Badge variant="secondary" className="text-xs">
//                             +{api.tags.length - 2}
//                           </Badge>
//                         )}
//                       </div>
//                     ) : (
//                       <span className="text-muted-foreground text-xs">
//                         No tags
//                       </span>
//                     )}
//                   </TableCell>
//                   <TableCell>
//                     <span className="text-xs text-muted-foreground truncate max-w-[150px] inline-block">
//                       {api.githubRepo}
//                     </span>
//                   </TableCell>
//                   <TableCell>{formatDate(api.submittedAt)}</TableCell>
//                   <TableCell>
//                     <div className="flex items-center gap-2">
//                       <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={() => handleViewDetails(api.id)}
//                       >
//                         Details
//                       </Button>
//                       <DropdownMenu>
//                         <DropdownMenuTrigger asChild>
//                           <Button
//                             variant="ghost"
//                             size="icon"
//                             className="h-8 w-8"
//                           >
//                             <MoreVertical className="h-4 w-4" />
//                           </Button>
//                         </DropdownMenuTrigger>
//                         <DropdownMenuContent align="end">
//                           <DropdownMenuItem
//                             onClick={() => handleViewDetails(api.id)}
//                           >
//                             <Eye className="h-4 w-4 mr-2" /> View Details
//                           </DropdownMenuItem>
//                           <DropdownMenuItem
//                             onClick={() => handleEditApi(api.id)}
//                           >
//                             <Edit className="h-4 w-4 mr-2" /> Edit
//                           </DropdownMenuItem>
//                           <DropdownMenuSeparator />
//                           <DropdownMenuItem
//                             className="text-red-600"
//                             onClick={() => handleDeleteApi(api.id, api.name)}
//                           >
//                             <Trash className="h-4 w-4 mr-2" /> Delete
//                           </DropdownMenuItem>
//                         </DropdownMenuContent>
//                       </DropdownMenu>
//                     </div>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </div>
//       )}
//     </div>
//   );
// }
