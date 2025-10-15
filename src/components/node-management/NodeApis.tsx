// 'use client';

// import { useState, useEffect } from 'react';
// import { Button } from '@/components/ui/button';
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardFooter,
//     CardHeader,
//     CardTitle,
// } from '@/components/ui/card';
// import {
//     AlertCircle,
//     ExternalLink,
//     Loader2,
//     RefreshCw,
//     Copy,
// } from 'lucide-react';
// import { Alert, AlertDescription } from '@/components/ui/alert';
// import { apiConfig } from '@/services/apiConfig';
// import { handleErrorApi } from '@/lib/utils';
// import { useToast } from '@/hooks/use-toast';
// import { Separator } from '@/components/ui/separator';

// import { Link } from 'react-router-dom';
// import type { NodeSchemaType } from '@/validation/nodetierSchema';
// import type { ApiDetailSchemaType } from '@/validation/apiSchema';

// interface NodeApisProps {
//     node: NodeSchemaType;
//     isLoading: boolean;
// }

// export function NodeApis({
//     node,
//     isLoading,
// }: // onUndeploySuccess,
// NodeApisProps) {
//     const { toast } = useToast();
//     const [apiDetails, setApiDetails] = useState<ApiDetailSchemaType | null>(
//         null
//     );
//     const [isLoadingDetails, setIsLoadingDetails] = useState(false);

//     const fetchApiDetails = async () => {
//         if (!node.apiId) return;

//         setIsLoadingDetails(true);
//         try {
//             const response = await apiConfig.getApiDetail(node.apiId);
//             if (!response.payload) {
//                 throw new Error(
//                     `Error fetching API details: ${response.status}`
//                 );
//             }

//             setApiDetails(response.payload.data);
//         } catch (error) {
//             console.error('Failed to fetch API details:', error);
//             handleErrorApi(error);
//         } finally {
//             setIsLoadingDetails(false);
//         }
//     };

//     const copyToClipboard = (text: string, message: string) => {
//         navigator.clipboard.writeText(text).then(
//             () => {
//                 toast({
//                     title: 'Copied!',
//                     description: message,
//                     variant: 'default',
//                 });
//             },
//             (err) => {
//                 console.error('Could not copy text: ', err);
//                 toast({
//                     title: 'Failed to copy',
//                     description: 'Please try again or copy manually',
//                     variant: 'destructive',
//                 });
//             }
//         );
//     };

//     // Fetch API details when the component mounts or when node.apiId changes
//     useEffect(() => {
//         if (node.apiId) {
//             fetchApiDetails();
//         }
//     }, [node.apiId]);

//     if (isLoading) {
//         return (
//             <Card>
//                 <CardContent className="pt-6">
//                     <div className="flex items-center justify-center py-8">
//                         <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
//                     </div>
//                 </CardContent>
//             </Card>
//         );
//     }

//     if (!node.apiId) {
//         return (
//             <Card>
//                 <CardContent className="pt-6">
//                     <div className="flex flex-col items-center justify-center py-8 text-center">
//                         <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
//                         <h3 className="text-lg font-medium mb-2">
//                             No API Deployed
//                         </h3>
//                         <p className="text-muted-foreground mb-4">
//                             This node doesn't have any API deployed yet.
//                         </p>
//                         <Button asChild>
//                             <Link to="/apis">Browse APIs</Link>
//                         </Button>
//                     </div>
//                 </CardContent>
//             </Card>
//         );
//     }

//     return (
//         <Card>
//             <CardHeader>
//                 <CardTitle className="flex items-center justify-between">
//                     <span>Deployed API</span>
//                     <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={fetchApiDetails}
//                         disabled={isLoadingDetails}
//                     >
//                         {isLoadingDetails ? (
//                             <>
//                                 <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
//                                 Loading...
//                             </>
//                         ) : (
//                             <>
//                                 <RefreshCw className="mr-2 h-4 w-4" />
//                                 Refresh
//                             </>
//                         )}
//                     </Button>
//                 </CardTitle>
//                 <CardDescription>
//                     Manage the API deployed on this node
//                 </CardDescription>
//             </CardHeader>
//             <CardContent>
//                 {isLoadingDetails ? (
//                     <div className="flex items-center justify-center py-8">
//                         <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
//                     </div>
//                 ) : apiDetails ? (
//                     <div className="space-y-4">
//                         <div className="flex items-center gap-4">
//                             {apiDetails.logoUrl && (
//                                 <img
//                                     src={
//                                         apiDetails.logoUrl || '/placeholder.svg'
//                                     }
//                                     alt={`${apiDetails.name} logo`}
//                                     className="h-16 w-16 rounded-md object-cover"
//                                 />
//                             )}
//                             <div>
//                                 <h3 className="text-lg font-medium">
//                                     {apiDetails.name}
//                                 </h3>
//                                 {/* <p className="text-sm text-muted-foreground">
//                                     {apiDetails.description}
//                                 </p> */}
//                             </div>
//                         </div>

//                         <Separator />

//                         <div>
//                             <h4 className="text-sm font-medium mb-1">
//                                 API Key
//                             </h4>
//                             <div className="flex items-center gap-2">
//                                 <code className="text-xs bg-muted px-2 py-1 rounded flex-1 overflow-x-auto">
//                                     {node.apiKey || 'No API key available'}
//                                 </code>
//                                 <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={() =>
//                                         copyToClipboard(
//                                             node.apiKey,
//                                             'API key copied to clipboard'
//                                         )
//                                     }
//                                     title="Copy API key"
//                                 >
//                                     <Copy className="h-4 w-4" />
//                                 </Button>
//                             </div>
//                         </div>

//                         <div>
//                             <h4 className="text-sm font-medium mb-1">
//                                 Endpoints
//                             </h4>
//                             {node.subdomains && node.subdomains.length > 0 ? (
//                                 <div className="space-y-2">
//                                     {node.subdomains.map((subdomain, index) => (
//                                         <div
//                                             key={index}
//                                             className="flex items-center gap-2"
//                                         >
//                                             <code className="text-xs bg-muted px-2 py-1 rounded flex-1">
//                                                 https://{subdomain}
//                                             </code>
//                                             <Button
//                                                 variant="ghost"
//                                                 size="icon"
//                                                 className="h-6 w-6"
//                                                 onClick={() =>
//                                                     copyToClipboard(
//                                                         `https://${subdomain}`,
//                                                         'Endpoint URL copied to clipboard'
//                                                     )
//                                                 }
//                                             >
//                                                 <Copy className="h-3 w-3" />
//                                             </Button>
//                                             <Button
//                                                 variant="ghost"
//                                                 size="icon"
//                                                 className="h-6 w-6"
//                                                 onClick={() =>
//                                                     window.open(
//                                                         `https://${subdomain}`,
//                                                         '_blank'
//                                                     )
//                                                 }
//                                             >
//                                                 <ExternalLink className="h-3 w-3" />
//                                             </Button>
//                                         </div>
//                                     ))}
//                                 </div>
//                             ) : (
//                                 <p className="text-sm text-muted-foreground">
//                                     No endpoints available
//                                 </p>
//                             )}
//                         </div>
//                     </div>
//                 ) : (
//                     <Alert>
//                         <AlertCircle className="h-4 w-4" />
//                         <AlertDescription>
//                             Could not load API details. Please try refreshing.
//                         </AlertDescription>
//                     </Alert>
//                 )}
//             </CardContent>

//             <CardFooter className="flex justify-between">
//                 <Button variant="outline" asChild>
//                     <Link to={`/marketplace/${node.apiId}`}>
//                         View API Details
//                     </Link>
//                 </Button>
//             </CardFooter>
//         </Card>
//     );
// }
'use client';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { AlertCircle, ExternalLink, Loader2, Copy } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

import { Link } from 'react-router-dom';
import type { NodeSchemaType } from '@/validation/nodetierSchema';
import type { ApiDetailSchemaType } from '@/validation/apiSchema';

interface NodeApisProps {
    node: NodeSchemaType;
    isLoading: boolean;
    apiDetails: ApiDetailSchemaType | null; // Thêm prop apiDetails
}

export function NodeApis({ node, isLoading, apiDetails }: NodeApisProps) {
    const { toast } = useToast();

    const copyToClipboard = (text: string, message: string) => {
        navigator.clipboard.writeText(text).then(
            () => {
                toast({
                    title: 'Copied!',
                    description: message,
                    variant: 'default',
                });
            },
            (err) => {
                console.error('Could not copy text: ', err);
                toast({
                    title: 'Failed to copy',
                    description: 'Please try again or copy manually',
                    variant: 'destructive',
                });
            }
        );
    };

    if (isLoading) {
        return (
            <Card>
                <CardContent className="pt-6">
                    <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (!node.apiId) {
        return (
            <Card>
                <CardContent className="pt-6">
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                        <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium mb-2">
                            No API Deployed
                        </h3>
                        <p className="text-muted-foreground mb-4">
                            This node doesn't have any API deployed yet.
                        </p>
                        <Button asChild>
                            <Link to="/apis">Browse APIs</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    <span>Deployed API</span>
                </CardTitle>
                <CardDescription>
                    Manage the API deployed on this node
                </CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                ) : apiDetails ? (
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            {apiDetails.logoUrl && (
                                <img
                                    src={
                                        apiDetails.logoUrl || '/placeholder.svg'
                                    }
                                    alt={`${apiDetails.name} logo`}
                                    className="h-16 w-16 rounded-md object-cover"
                                />
                            )}
                            <div>
                                <h3 className="text-lg font-medium">
                                    {apiDetails.name}
                                </h3>
                                {/* <p className="text-sm text-muted-foreground">
                                    {apiDetails.description}
                                </p> */}
                            </div>
                        </div>

                        <Separator />

                        <div>
                            <h4 className="text-sm font-medium mb-1">
                                API Key
                            </h4>
                            <div className="flex items-center gap-2">
                                <code className="text-xs bg-muted px-2 py-1 rounded flex-1 overflow-x-auto">
                                    {node.apiKey || 'No API key available'}
                                </code>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() =>
                                        copyToClipboard(
                                            node.apiKey,
                                            'API key copied to clipboard'
                                        )
                                    }
                                    title="Copy API key"
                                >
                                    <Copy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-sm font-medium mb-1">
                                Endpoints
                            </h4>
                            {node.subdomains && node.subdomains.length > 0 ? (
                                <div className="space-y-2">
                                    {node.subdomains.map((subdomain, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-2"
                                        >
                                            <code className="text-xs bg-muted px-2 py-1 rounded flex-1">
                                                https://{subdomain}
                                            </code>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-6 w-6"
                                                onClick={() =>
                                                    copyToClipboard(
                                                        `https://${subdomain}`,
                                                        'Endpoint URL copied to clipboard'
                                                    )
                                                }
                                            >
                                                <Copy className="h-3 w-3" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-6 w-6"
                                                onClick={() =>
                                                    window.open(
                                                        `https://${subdomain}`,
                                                        '_blank'
                                                    )
                                                }
                                            >
                                                <ExternalLink className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground">
                                    No endpoints available
                                </p>
                            )}
                        </div>
                    </div>
                ) : (
                    <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                            Could not load API details. Please try refreshing.
                        </AlertDescription>
                    </Alert>
                )}
            </CardContent>

            <CardFooter className="flex justify-between">
                <Button variant="outline" asChild>
                    <Link to={`/marketplace/${node.apiId}`}>
                        View API Details
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
