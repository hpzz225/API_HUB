// 'use client';

// import { useState, useEffect } from 'react';
// import {
//     Dialog,
//     DialogContent,
//     DialogDescription,
//     DialogHeader,
//     DialogTitle,
//     DialogFooter,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Separator } from '@/components/ui/separator';
// import { Badge } from '@/components/ui/badge';
// import { Skeleton } from '@/components/ui/skeleton';
// import {
//     AlertCircle,
//     Check,
//     Cpu,
//     MemoryStickIcon as Memory,
//     Database,
//     Server,
//     ShieldCheck,
//     Zap,
// } from 'lucide-react';
// import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
// import type { NodeTierSchemaType } from '@/validation/nodetierSchema';
// import { apiConfig } from '@/services/apiConfig';
// import { handleErrorApi } from '@/lib/utils';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '@/hooks/use-auth';

// interface NodeTierDetailDialogProps {
//     tierId: string; //selectedTierId
//     open: boolean;
//     onOpenChange: (open: boolean) => void;
//     isProvider?: boolean;
// }

// export function NodeTierDetailDialog({
//     tierId,
//     open,
//     onOpenChange,
//     isProvider = false,
// }: NodeTierDetailDialogProps) {
//     const [tier, setTier] = useState<NodeTierSchemaType | null>(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);
//     const [rentLoading, setRentLoading] = useState(false);

//     const navigate = useNavigate();
//     const { state } = useAuth();
//     const { isAuthenticated } = state;

//     useEffect(() => {
//         if (open && tierId) {
//             fetchTierDetails();
//         }
//     }, [open, tierId]);

//     const fetchTierDetails = async () => {
//         setLoading(true);
//         setError(null);
//         try {
//             const response = await apiConfig.getNodeTierById(tierId);
//             if (!response) {
//                 throw new Error('Failed to fetch node tier details');
//             }
//             if (response.payload) {
//                 setTier(response.payload.data);
//             } else {
//                 throw new Error('Invalid data format received from API');
//             }
//         } catch (err) {
//             console.error('Error fetching node tier details:', err);
//             setError(err instanceof Error ? err.message : 'Unknown error');
//             handleErrorApi(err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     const formatPrice = (price: number) =>
//         new Intl.NumberFormat('vi-VN', {
//             style: 'currency',
//             currency: 'VND',
//             minimumFractionDigits: 0,
//             maximumFractionDigits: 0,
//         }).format(price);

//     const handleRent = async () => {
//         if (!tier) return;
//         if (!isAuthenticated) {
//             navigate('/signin', {
//                 state: { redirect: `/node-tiers?tierId=${tierId}` },
//             });
//             return;
//         }
//         setRentLoading(true);
//         try {
//             const response = await apiConfig.createCheckoutSession(tier.id);
//             console.log('response', response);
//             if (!response) {
//                 throw new Error('Failed to create checkout session');
//             }
//             if (response.payload.data) {
//                 window.location.href = response.payload.data;
//             } else {
//                 throw new Error('No checkout URL returned from API');
//             }
//         } catch (err) {
//             console.error('Error creating checkout session:', err);
//             setError(err instanceof Error ? err.message : 'Unknown error');
//             handleErrorApi(err);
//         } finally {
//             setRentLoading(false);
//         }
//     };

//     if (!open) return null;

//     return (
//         <Dialog open={open} onOpenChange={onOpenChange}>
//             <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
//                 {loading ? (
//                     <div className="space-y-4">
//                         <Skeleton className="h-8 w-64" />
//                         <Skeleton className="h-4 w-full" />
//                         <div className="grid grid-cols-2 gap-4 mt-6">
//                             <Skeleton className="h-24 w-full" />
//                             <Skeleton className="h-24 w-full" />
//                             <Skeleton className="h-24 w-full" />
//                             <Skeleton className="h-24 w-full" />
//                         </div>
//                     </div>
//                 ) : error ? (
//                     <Alert variant="destructive">
//                         <AlertCircle className="h-4 w-4" />
//                         <AlertTitle>Error</AlertTitle>
//                         <AlertDescription>{error}</AlertDescription>
//                     </Alert>
//                 ) : tier ? (
//                     <>
//                         <DialogHeader>
//                             <div className="flex items-center justify-between">
//                                 <DialogTitle className="text-2xl">
//                                     {tier.name}
//                                 </DialogTitle>
//                                 <Badge variant="outline" className="text-sm">
//                                     Tier Level {tier.tierValue}
//                                 </Badge>
//                             </div>
//                             <DialogDescription className="text-base mt-2">
//                                 {tier.description}
//                             </DialogDescription>
//                         </DialogHeader>

//                         <Tabs defaultValue="specs" className="mt-6">
//                             <TabsList className="grid grid-cols-3 mb-4">
//                                 <TabsTrigger value="specs">
//                                     Specifications
//                                 </TabsTrigger>
//                                 <TabsTrigger value="features">
//                                     Features
//                                 </TabsTrigger>
//                                 <TabsTrigger value="pricing">
//                                     Pricing
//                                 </TabsTrigger>
//                             </TabsList>

//                             <TabsContent value="specs" className="space-y-4">
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                     <div className="bg-gray-50 p-4 rounded-lg border">
//                                         <div className="flex items-center mb-2">
//                                             <Cpu className="h-5 w-5 text-purple-600 mr-2" />
//                                             <h3 className="font-medium">
//                                                 CPU Resources
//                                             </h3>
//                                         </div>
//                                         <div className="space-y-2 ml-7">
//                                             <div>
//                                                 <p className="text-sm text-gray-500">
//                                                     Requests:
//                                                 </p>
//                                                 <p className="font-medium">
//                                                     {tier.requestsCpu}
//                                                 </p>
//                                             </div>
//                                             <div>
//                                                 <p className="text-sm text-gray-500">
//                                                     Limits:
//                                                 </p>
//                                                 <p className="font-medium">
//                                                     {tier.limitsCpu}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="bg-gray-50 p-4 rounded-lg border">
//                                         <div className="flex items-center mb-2">
//                                             <Memory className="h-5 w-5 text-purple-600 mr-2" />
//                                             <h3 className="font-medium">
//                                                 Memory Resources
//                                             </h3>
//                                         </div>
//                                         <div className="space-y-2 ml-7">
//                                             <div>
//                                                 <p className="text-sm text-gray-500">
//                                                     Requests:
//                                                 </p>
//                                                 <p className="font-medium">
//                                                     {tier.requestsMemory}
//                                                 </p>
//                                             </div>
//                                             <div>
//                                                 <p className="text-sm text-gray-500">
//                                                     Limits:
//                                                 </p>
//                                                 <p className="font-medium">
//                                                     {tier.limitsMemory}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="bg-gray-50 p-4 rounded-lg border">
//                                         <div className="flex items-center mb-2">
//                                             <Database className="h-5 w-5 text-purple-600 mr-2" />
//                                             <h3 className="font-medium">
//                                                 Pod Capacity
//                                             </h3>
//                                         </div>
//                                         <div className="ml-7">
//                                             <p className="text-sm text-gray-500">
//                                                 Maximum Pods:
//                                             </p>
//                                             <p className="font-medium">
//                                                 {tier.maxPod}
//                                             </p>
//                                         </div>
//                                     </div>

//                                     <div className="bg-gray-50 p-4 rounded-lg border">
//                                         <div className="flex items-center mb-2">
//                                             <Server className="h-5 w-5 text-purple-600 mr-2" />
//                                             <h3 className="font-medium">
//                                                 Infrastructure
//                                             </h3>
//                                         </div>
//                                         <div className="ml-7">
//                                             <p className="text-sm text-gray-500">
//                                                 Type:
//                                             </p>
//                                             <p className="font-medium">
//                                                 {isProvider
//                                                     ? 'Provider Infrastructure'
//                                                     : 'Client Infrastructure'}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="bg-gray-50 p-4 rounded-lg border mt-4">
//                                     <h3 className="font-medium mb-2">
//                                         Technical Specifications
//                                     </h3>
//                                     <ul className="space-y-2">
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 Kubernetes-based infrastructure
//                                                 with automatic scaling
//                                             </span>
//                                         </li>
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 High-availability configuration
//                                                 with multi-zone deployment
//                                             </span>
//                                         </li>
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 Dedicated namespace with
//                                                 resource quotas and limits
//                                             </span>
//                                         </li>
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 Automated health checks and
//                                                 self-healing capabilities
//                                             </span>
//                                         </li>
//                                     </ul>
//                                 </div>
//                             </TabsContent>

//                             <TabsContent value="features" className="space-y-4">
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                     <div className="bg-gray-50 p-4 rounded-lg border">
//                                         <div className="flex items-center mb-2">
//                                             <ShieldCheck className="h-5 w-5 text-purple-600 mr-2" />
//                                             <h3 className="font-medium">
//                                                 Security Features
//                                             </h3>
//                                         </div>
//                                         <ul className="space-y-2 ml-7">
//                                             <li className="flex items-start">
//                                                 <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                                 <span>
//                                                     Network policies and
//                                                     firewall protection
//                                                 </span>
//                                             </li>
//                                             <li className="flex items-start">
//                                                 <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                                 <span>
//                                                     Encrypted data at rest and
//                                                     in transit
//                                                 </span>
//                                             </li>
//                                             <li className="flex items-start">
//                                                 <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                                 <span>
//                                                     Regular security patches and
//                                                     updates
//                                                 </span>
//                                             </li>
//                                         </ul>
//                                     </div>

//                                     <div className="bg-gray-50 p-4 rounded-lg border">
//                                         <div className="flex items-center mb-2">
//                                             <Zap className="h-5 w-5 text-purple-600 mr-2" />
//                                             <h3 className="font-medium">
//                                                 Performance Features
//                                             </h3>
//                                         </div>
//                                         <ul className="space-y-2 ml-7">
//                                             <li className="flex items-start">
//                                                 <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                                 <span>
//                                                     Auto-scaling based on
//                                                     resource utilization
//                                                 </span>
//                                             </li>
//                                             <li className="flex items-start">
//                                                 <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                                 <span>
//                                                     Load balancing for optimal
//                                                     traffic distribution
//                                                 </span>
//                                             </li>
//                                             <li className="flex items-start">
//                                                 <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                                 <span>
//                                                     Performance monitoring and
//                                                     alerting
//                                                 </span>
//                                             </li>
//                                         </ul>
//                                     </div>
//                                 </div>

//                                 <div className="bg-gray-50 p-4 rounded-lg border mt-4">
//                                     <h3 className="font-medium mb-2">
//                                         Support and Maintenance
//                                     </h3>
//                                     <ul className="space-y-2">
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 24/7 technical support via chat
//                                                 and email
//                                             </span>
//                                         </li>
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 Regular maintenance windows with
//                                                 minimal downtime
//                                             </span>
//                                         </li>
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 Comprehensive documentation and
//                                                 knowledge base
//                                             </span>
//                                         </li>
//                                         {tier.tierValue > 1 && (
//                                             <li className="flex items-start">
//                                                 <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                                 <span>
//                                                     Priority support with
//                                                     dedicated account manager
//                                                 </span>
//                                             </li>
//                                         )}
//                                     </ul>
//                                 </div>
//                             </TabsContent>

//                             <TabsContent value="pricing" className="space-y-4">
//                                 <div className="bg-gray-50 p-6 rounded-lg border text-center">
//                                     <h3 className="text-2xl font-bold mb-1">
//                                         {formatPrice(tier.price)}
//                                     </h3>

//                                     <Separator className="my-4" />
//                                     <div className="text-left space-y-3 mb-6">
//                                         <div className="flex justify-between">
//                                             <span className="text-gray-500">
//                                                 Base price
//                                             </span>
//                                             <span className="font-medium">
//                                                 {formatPrice(tier.price)}
//                                             </span>
//                                         </div>
//                                         <div className="flex justify-between">
//                                             <span className="text-gray-500">
//                                                 Setup fee
//                                             </span>
//                                             <span className="font-medium">
//                                                 {formatPrice(0)}
//                                             </span>
//                                         </div>
//                                         <Separator className="my-2" />
//                                         <div className="flex justify-between">
//                                             <span className="font-medium">
//                                                 Total (monthly)
//                                             </span>
//                                             <span className="font-bold">
//                                                 {formatPrice(tier.price)}
//                                             </span>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 <div className="bg-gray-50 p-4 rounded-lg border mt-4">
//                                     <h3 className="font-medium mb-2">
//                                         Billing Information
//                                     </h3>
//                                     <ul className="space-y-2">
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 Monthly billing with automatic
//                                                 payments
//                                             </span>
//                                         </li>
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 No long-term contracts, cancel
//                                                 anytime
//                                             </span>
//                                         </li>
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 Usage reports and cost analysis
//                                                 tools
//                                             </span>
//                                         </li>
//                                         <li className="flex items-start">
//                                             <Check className="h-4 w-4 text-green-500 mr-2 mt-1" />
//                                             <span>
//                                                 Volume discounts available for
//                                                 annual commitments
//                                             </span>
//                                         </li>
//                                     </ul>
//                                 </div>
//                             </TabsContent>
//                         </Tabs>

//                         <DialogFooter className="mt-6">
//                             <div className="flex flex-col sm:flex-row gap-3 w-full">
//                                 <Button
//                                     variant="outline"
//                                     className="flex-1"
//                                     onClick={() => onOpenChange(false)}
//                                 >
//                                     Close
//                                 </Button>
//                                 <Button
//                                     className="flex-1"
//                                     onClick={handleRent}
//                                     disabled={rentLoading}
//                                 >
//                                     {rentLoading
//                                         ? 'Processing...'
//                                         : isProvider
//                                         ? 'Rent Node (Provider)'
//                                         : 'Rent Node'}
//                                 </Button>
//                             </div>
//                         </DialogFooter>
//                     </>
//                 ) : (
//                     <Alert>
//                         <AlertCircle className="h-4 w-4" />
//                         <AlertTitle>Not Found</AlertTitle>
//                         <AlertDescription>
//                             The requested node tier could not be found.
//                         </AlertDescription>
//                     </Alert>
//                 )}
//             </DialogContent>
//         </Dialog>
//     );
// }
