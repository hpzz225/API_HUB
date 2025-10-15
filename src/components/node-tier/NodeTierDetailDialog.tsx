// // import { useState, useEffect } from 'react';
// // import {
// //     Dialog,
// //     DialogContent,
// //     DialogDescription,
// //     DialogFooter,
// //     DialogHeader,
// //     DialogTitle,
// // } from '@/components/ui/dialog';
// // import { Button } from '@/components/ui/button';
// // import { Skeleton } from '@/components/ui/skeleton';
// // import {
// //     Check,
// //     Cpu,
// //     MemoryStickIcon as Memory,
// //     AlertCircle,
// //     Shield,
// // } from 'lucide-react';
// // import { handleErrorApi } from '@/lib/utils';
// // import { Badge } from '@/components/ui/badge';
// // import { Separator } from '@/components/ui/separator';
// // import { Progress } from '@/components/ui/progress';

// // import { NodeTierSchemaType } from '@/validation/nodetierSchema';
// // import { apiConfig } from '@/services/apiConfig';
// // import { useNavigate } from 'react-router-dom';
// // import { useAuth } from '@/hooks/use-auth';

// // interface NodeTierDetailDialogProps {
// //     tierId: string;
// //     open: boolean;
// //     onOpenChange: (open: boolean) => void;
// // }

// // export const NodeTierDetailDialog = ({
// //     tierId,
// //     open,
// //     onOpenChange,
// // }: NodeTierDetailDialogProps) => {
// //     const [tierDetail, setTierDetail] = useState<NodeTierSchemaType | null>(
// //         null
// //     );
// //     const [loading, setLoading] = useState(true);
// //     const [error, setError] = useState<string | null>(null);

// //     const [rentLoading, setRentLoading] = useState(false);
// //     const navigate = useNavigate();
// //     const { state } = useAuth();
// //     const { isAuthenticated } = state;
// //     useEffect(() => {
// //         if (open && tierId) {
// //             fetchTierDetail();
// //         }
// //     }, [open, tierId]);

// //     const fetchTierDetail = async () => {
// //         setLoading(true);
// //         setError(null);

// //         try {
// //             const response = await apiConfig.getNodeTierById(tierId);

// //             if (!response) {
// //                 throw new Error('Failed to fetch tier detail');
// //             }

// //             if (response.payload) {
// //                 setTierDetail(response.payload.data);
// //             } else {
// //                 throw new Error('Invalid data format received from API');
// //             }
// //         } catch (err) {
// //             console.error('Error fetching tier detail:', err);
// //             setError(err instanceof Error ? err.message : 'Unknown error');
// //             handleErrorApi(err);
// //         } finally {
// //             setLoading(false);
// //         }
// //     };

// //     const formatPrice = (price: number) =>
// //         new Intl.NumberFormat('vi-VN', {
// //             style: 'currency',
// //             currency: 'VND',
// //             minimumFractionDigits: 0,
// //             maximumFractionDigits: 0,
// //         }).format(price);

// //     const calculateStrength = (value: string, isMemory = false) => {
// //         const numericPart = Number.parseFloat(value.replace(/[^0-9.]/g, ''));
// //         if (isMemory) {
// //             return Math.min(numericPart * 25, 100);
// //         }
// //         return Math.min(numericPart * 50, 100);
// //     };

// //     const handleRent = async () => {
// //         if (!tierDetail) return;
// //         if (!isAuthenticated) {
// //             navigate('/signin', {
// //                 state: { redirect: `/node-tiers?tierId=${tierId}` },
// //             });
// //             return;
// //         }
// //         setRentLoading(true);
// //         try {
// //             const response = await apiConfig.createCheckoutSession(
// //                 tierDetail.id
// //             );
// //             console.log('response', response);
// //             if (!response) {
// //                 throw new Error('Failed to create checkout session');
// //             }
// //             if (response.payload.data) {
// //                 // if (import.meta.env.MODE === 'development') {
// //                 // window.location.href = `http://localhost:5173/success`;
// //                 // } else {
// //                 window.location.href = response.payload.data;
// //                 // }
// //             } else {
// //                 throw new Error('No checkout URL returned from API');
// //             }
// //         } catch (err) {
// //             console.error('Error creating checkout session:', err);
// //             setError(err instanceof Error ? err.message : 'Unknown error');
// //             handleErrorApi(err);
// //         } finally {
// //             setRentLoading(false);
// //         }
// //     };

// //     return (
// //         <Dialog open={open} onOpenChange={onOpenChange}>
// //             <DialogContent className="sm:max-w-[600px] h-[700px] overflow-y-auto">
// //                 <DialogHeader>
// //                     {loading ? (
// //                         <>
// //                             <Skeleton className="h-7 w-40 mb-2" />
// //                             <Skeleton className="h-5 w-64" />
// //                         </>
// //                     ) : error ? (
// //                         <>
// //                             <DialogTitle className="text-red-600">
// //                                 Error Loading Tier Details
// //                             </DialogTitle>
// //                             <DialogDescription>
// //                                 We encountered a problem loading the tier
// //                                 information.
// //                             </DialogDescription>
// //                         </>
// //                     ) : tierDetail ? (
// //                         <>
// //                             <div className="flex items-center justify-between">
// //                                 <DialogTitle className="text-2xl font-bold">
// //                                     {tierDetail.name} Tier
// //                                 </DialogTitle>
// //                                 <Badge variant="outline" className="bg-gray-50">
// //                                     Tier {tierDetail.tierValue}
// //                                 </Badge>
// //                             </div>
// //                             <DialogDescription>
// //                                 {tierDetail.description}
// //                             </DialogDescription>
// //                         </>
// //                     ) : null}
// //                 </DialogHeader>

// //                 {loading ? (
// //                     <div className="space-y-4 py-4">
// //                         <Skeleton className="h-10 w-32 mb-4" />
// //                         <Skeleton className="h-4 w-full mb-2" />
// //                         <Skeleton className="h-4 w-full mb-2" />
// //                         <Skeleton className="h-4 w-3/4 mb-6" />
// //                         <div className="space-y-3">
// //                             <Skeleton className="h-4 w-full" />
// //                             <Skeleton className="h-4 w-full" />
// //                             <Skeleton className="h-4 w-full" />
// //                             <Skeleton className="h-4 w-full" />
// //                         </div>
// //                     </div>
// //                 ) : error ? (
// //                     <div className="flex items-center justify-center py-6 text-center">
// //                         <div>
// //                             <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-2" />
// //                             <p className="text-red-600">{error}</p>
// //                             <Button
// //                                 variant="outline"
// //                                 className="mt-4"
// //                                 onClick={fetchTierDetail}
// //                             >
// //                                 Try Again
// //                             </Button>
// //                         </div>
// //                     </div>
// //                 ) : tierDetail ? (
// //                     <div className="py-4">
// //                         {/* <div className="flex justify-center mb-6">
// //                             <div className="inline-flex rounded-md border p-1">
// //                                 <Button
// //                                     variant={
// //                                         selectedBillingCycle === 'monthly'
// //                                             ? 'default'
// //                                             : 'ghost'
// //                                     }
// //                                     size="sm"
// //                                     onClick={() =>
// //                                         setSelectedBillingCycle('monthly')
// //                                     }
// //                                 >
// //                                     Monthly
// //                                 </Button>
// //                                 <Button
// //                                     variant={
// //                                         selectedBillingCycle === 'yearly'
// //                                             ? 'default'
// //                                             : 'ghost'
// //                                     }
// //                                     size="sm"
// //                                     onClick={() =>
// //                                         setSelectedBillingCycle('yearly')
// //                                     }
// //                                     className="relative"
// //                                 >
// //                                     Yearly
// //                                     <span className="absolute -top-2 -right-2 bg-green-100 text-green-800 text-xs px-1.5 py-0.5 rounded-full">
// //                                         -17%
// //                                     </span>
// //                                 </Button>
// //                             </div>
// //                         </div> */}

// //                         {/* <div className="mb-6 text-center">
// //                             <p className="text-4xl font-bold">
// //                                 {formatPrice(
// //                                     tierDetail.price,
// //                                     selectedBillingCycle
// //                                 )}
// //                             </p>
// //                             <p className="text-sm text-gray-500">
// //                                 per{' '}
// //                                 {selectedBillingCycle === 'monthly'
// //                                     ? 'month'
// //                                     : 'year'}
// //                                 {selectedBillingCycle === 'yearly' &&
// //                                     ' (2 months free)'}
// //                             </p>
// //                         </div> */}
// //                         <div className="mb-6 text-center">
// //                             <p className="text-4xl font-bold">
// //                                 {formatPrice(tierDetail.price)}
// //                             </p>
// //                             <p className="text-sm text-gray-500">manual</p>
// //                         </div>
// //                         <Separator className="my-6" />

// //                         <div className="space-y-6">
// //                             <h4 className="font-medium text-lg">
// //                                 Resource Allocation
// //                             </h4>

// //                             <div className="space-y-4">
// //                                 <div>
// //                                     <div className="flex items-center justify-between mb-2">
// //                                         <div className="flex items-center">
// //                                             <Cpu className="h-4 w-4 text-primary mr-2" />
// //                                             <span className="font-medium">
// //                                                 CPU
// //                                             </span>
// //                                         </div>
// //                                         <div className="text-sm text-gray-500">
// //                                             <span className="font-medium text-black">
// //                                                 {tierDetail.requestsCpu}
// //                                             </span>{' '}
// //                                             requests /
// //                                             <span className="font-medium text-black ml-1">
// //                                                 {tierDetail.limitsCpu}
// //                                             </span>{' '}
// //                                             limits
// //                                         </div>
// //                                     </div>
// //                                     <Progress
// //                                         value={calculateStrength(
// //                                             tierDetail.limitsCpu
// //                                         )}
// //                                         className="h-2"
// //                                     />
// //                                 </div>

// //                                 <div>
// //                                     <div className="flex items-center justify-between mb-2">
// //                                         <div className="flex items-center">
// //                                             <Memory className="h-4 w-4 text-primary mr-2" />
// //                                             <span className="font-medium">
// //                                                 Memory
// //                                             </span>
// //                                         </div>
// //                                         <div className="text-sm text-gray-500">
// //                                             <span className="font-medium text-black">
// //                                                 {tierDetail.requestsMemory}
// //                                             </span>{' '}
// //                                             requests /
// //                                             <span className="font-medium text-black ml-1">
// //                                                 {tierDetail.limitsMemory}
// //                                             </span>{' '}
// //                                             limits
// //                                         </div>
// //                                     </div>
// //                                     <Progress
// //                                         value={calculateStrength(
// //                                             tierDetail.limitsMemory,
// //                                             true
// //                                         )}
// //                                         className="h-2"
// //                                     />
// //                                 </div>
// //                             </div>

// //                             <Separator className="my-6" />

// //                             <div className="space-y-4">
// //                                 <h4 className="font-medium text-lg">
// //                                     Features Included
// //                                 </h4>

// //                                 <div className="grid grid-cols-2 gap-3">
// //                                     <div className="flex items-start">
// //                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
// //                                         <span>24/7 Technical Support</span>
// //                                     </div>
// //                                     <div className="flex items-start">
// //                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
// //                                         <span>Automated Scaling</span>
// //                                     </div>
// //                                     <div className="flex items-start">
// //                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
// //                                         <span>Real-time Monitoring</span>
// //                                     </div>
// //                                     <div className="flex items-start">
// //                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
// //                                         <span>Automatic Backups</span>
// //                                     </div>
// //                                     <div className="flex items-start">
// //                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
// //                                         <span>Global CDN</span>
// //                                     </div>
// //                                     <div className="flex items-start">
// //                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
// //                                         <span>DDoS Protection</span>
// //                                     </div>
// //                                 </div>
// //                             </div>

// //                             <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex items-center gap-3">
// //                                 <div className="bg-primary/10 p-2 rounded-full">
// //                                     <Shield className="h-5 w-5 text-primary" />
// //                                 </div>
// //                                 <div>
// //                                     <p className="font-medium">
// //                                         Enterprise-grade security
// //                                     </p>
// //                                     <p className="text-sm text-gray-500">
// //                                         All tiers include our advanced security
// //                                         features
// //                                     </p>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </div>
// //                 ) : null}

// //                 <DialogFooter>
// //                     {!loading && !error && tierDetail && (
// //                         <>
// //                             <Button
// //                                 variant="outline"
// //                                 onClick={() => onOpenChange(false)}
// //                             >
// //                                 Cancel
// //                             </Button>
// //                             <Button onClick={handleRent} disabled={rentLoading}>
// //                                 {rentLoading
// //                                     ? 'Processing...'
// //                                     : `Rent ${tierDetail.name} Tier`}
// //                             </Button>
// //                         </>
// //                     )}
// //                 </DialogFooter>
// //             </DialogContent>
// //         </Dialog>
// //     );
// // };
// import { useState, useEffect } from 'react';
// import {
//     Dialog,
//     DialogContent,
//     DialogDescription,
//     DialogFooter,
//     DialogHeader,
//     DialogTitle,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Skeleton } from '@/components/ui/skeleton';
// import {
//     Check,
//     Cpu,
//     MemoryStickIcon as Memory,
//     AlertCircle,
//     Shield,
// } from 'lucide-react';
// import { handleErrorApi } from '@/lib/utils';
// import { Badge } from '@/components/ui/badge';
// import { Separator } from '@/components/ui/separator';
// import { Progress } from '@/components/ui/progress';

// import { NodeTierSchemaType } from '@/validation/nodetierSchema';
// import { apiConfig } from '@/services/apiConfig';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '@/hooks/use-auth';

// interface NodeTierDetailDialogProps {
//     tierId: string;
//     open: boolean;
//     onOpenChange: (open: boolean) => void;
// }

// export const NodeTierDetailDialog = ({
//     tierId,
//     open,
//     onOpenChange,
// }: NodeTierDetailDialogProps) => {
//     const [tierDetail, setTierDetail] = useState<NodeTierSchemaType | null>(
//         null
//     );
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);
//     const [rentLoading, setRentLoading] = useState(false);

//     const navigate = useNavigate();
//     const { state } = useAuth();
//     const { isAuthenticated } = state;

//     useEffect(() => {
//         if (open && tierId) {
//             fetchTierDetail();
//         }
//     }, [open, tierId]);

//     const fetchTierDetail = async () => {
//         setLoading(true);
//         setError(null);

//         try {
//             const response = await apiConfig.getNodeTierById(tierId);

//             if (!response) {
//                 throw new Error('Failed to fetch tier detail');
//             }

//             if (response.payload) {
//                 setTierDetail(response.payload.data);
//             } else {
//                 throw new Error('Invalid data format received from API');
//             }
//         } catch (err) {
//             console.error('Error fetching tier detail:', err);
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

//     // Hàm tính Progress dựa trên requests/limits
//     const calculateStrength = (requests: string, limits: string) => {
//         let reqValue = Number.parseFloat(requests.replace(/[^0-9.]/g, ''));
//         if (requests.includes('m')) reqValue /= 1000; // Chuyển milliCPU thành core
//         const limValue = Number.parseFloat(limits.replace(/[^0-9.]/g, ''));
//         return Math.min((reqValue / limValue) * 100, 100); // Tỷ lệ phần trăm
//     };

//     const handleRent = async () => {
//         if (!tierDetail) return;
//         if (!isAuthenticated) {
//             navigate('/signin', {
//                 state: { redirect: `/node-tiers?tierId=${tierId}` },
//             });
//             return;
//         }
//         setRentLoading(true);
//         try {
//             const response = await apiConfig.createCheckoutSession(
//                 tierDetail.id
//             );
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

//     return (
//         <Dialog open={open} onOpenChange={onOpenChange}>
//             <DialogContent className="sm:max-w-[600px] h-[700px] overflow-y-auto">
//                 <DialogHeader>
//                     {loading ? (
//                         <>
//                             <Skeleton className="h-7 w-40 mb-2" />
//                             <Skeleton className="h-5 w-64" />
//                         </>
//                     ) : error ? (
//                         <>
//                             <DialogTitle className="text-red-600">
//                                 Error Loading Tier Details
//                             </DialogTitle>
//                             <DialogDescription>
//                                 We encountered a problem loading the tier
//                                 information.
//                             </DialogDescription>
//                         </>
//                     ) : tierDetail ? (
//                         <>
//                             <div className="flex items-center justify-between">
//                                 <DialogTitle className="text-2xl font-bold">
//                                     {tierDetail.name} Tier
//                                 </DialogTitle>
//                                 <Badge variant="outline" className="bg-gray-50">
//                                     Tier {tierDetail.tierValue}
//                                 </Badge>
//                             </div>
//                             <DialogDescription>
//                                 {tierDetail.description}
//                             </DialogDescription>
//                         </>
//                     ) : null}
//                 </DialogHeader>

//                 {loading ? (
//                     <div className="space-y-4 py-4">
//                         <Skeleton className="h-10 w-32 mb-4" />
//                         <Skeleton className="h-4 w-full mb-2" />
//                         <Skeleton className="h-4 w-full mb-2" />
//                         <Skeleton className="h-4 w-3/4 mb-6" />
//                         <div className="space-y-3">
//                             <Skeleton className="h-4 w-full" />
//                             <Skeleton className="h-4 w-full" />
//                             <Skeleton className="h-4 w-full" />
//                             <Skeleton className="h-4 w-full" />
//                         </div>
//                     </div>
//                 ) : error ? (
//                     <div className="flex items-center justify-center py-6 text-center">
//                         <div>
//                             <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-2" />
//                             <p className="text-red-600">{error}</p>
//                             <Button
//                                 variant="outline"
//                                 className="mt-4"
//                                 onClick={fetchTierDetail}
//                             >
//                                 Try Again
//                             </Button>
//                         </div>
//                     </div>
//                 ) : tierDetail ? (
//                     <div className="py-4">
//                         <div className="mb-6 text-center">
//                             <p className="text-4xl font-bold">
//                                 {formatPrice(tierDetail.price)}
//                             </p>
//                             <p className="text-sm text-gray-500">manual</p>
//                         </div>
//                         <Separator className="my-6" />

//                         <div className="space-y-6">
//                             <h4 className="font-medium text-lg">
//                                 Resource Allocation
//                             </h4>

//                             <div className="space-y-4">
//                                 <div>
//                                     <div className="flex items-center justify-between mb-2">
//                                         <div className="flex items-center">
//                                             <Cpu className="h-4 w-4 text-primary mr-2" />
//                                             <span className="font-medium">
//                                                 CPU
//                                             </span>
//                                         </div>
//                                         <div className="text-sm text-gray-500">
//                                             <span className="font-medium text-black">
//                                                 {tierDetail.requestsCpu}
//                                             </span>{' '}
//                                             requests /
//                                             <span className="font-medium text-black ml-1">
//                                                 {tierDetail.limitsCpu}
//                                             </span>{' '}
//                                             limits
//                                         </div>
//                                     </div>
//                                     <Progress
//                                         value={calculateStrength(
//                                             tierDetail.requestsCpu,
//                                             tierDetail.limitsCpu
//                                         )}
//                                         className="h-2"
//                                     />
//                                 </div>

//                                 <div>
//                                     <div className="flex items-center justify-between mb-2">
//                                         <div className="flex items-center">
//                                             <Memory className="h-4 w-4 text-primary mr-2" />
//                                             <span className="font-medium">
//                                                 Memory
//                                             </span>
//                                         </div>
//                                         <div className="text-sm text-gray-500">
//                                             <span className="font-medium text-black">
//                                                 {tierDetail.requestsMemory}
//                                             </span>{' '}
//                                             requests /
//                                             <span className="font-medium text-black ml-1">
//                                                 {tierDetail.limitsMemory}
//                                             </span>{' '}
//                                             limits
//                                         </div>
//                                     </div>
//                                     <Progress
//                                         value={calculateStrength(
//                                             tierDetail.requestsMemory,
//                                             tierDetail.limitsMemory
//                                         )}
//                                         className="h-2"
//                                     />
//                                 </div>
//                             </div>

//                             <Separator className="my-6" />

//                             <div className="space-y-4">
//                                 <h4 className="font-medium text-lg">
//                                     Features Included
//                                 </h4>

//                                 <div className="grid grid-cols-2 gap-3">
//                                     <div className="flex items-start">
//                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                         <span>24/7 Technical Support</span>
//                                     </div>
//                                     <div className="flex items-start">
//                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                         <span>Automated Scaling</span>
//                                     </div>
//                                     <div className="flex items-start">
//                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                         <span>Real-time Monitoring</span>
//                                     </div>
//                                     <div className="flex items-start">
//                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                         <span>Automatic Backups</span>
//                                     </div>
//                                     <div className="flex items-start">
//                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                         <span>Global CDN</span>
//                                     </div>
//                                     <div className="flex items-start">
//                                         <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5" />
//                                         <span>DDoS Protection</span>
//                                     </div>
//                                 </div>
//                             </div>

//                             <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex items-center gap-3">
//                                 <div className="bg-primary/10 p-2 rounded-full">
//                                     <Shield className="h-5 w-5 text-primary" />
//                                 </div>
//                                 <div>
//                                     <p className="font-medium">
//                                         Enterprise-grade security
//                                     </p>
//                                     <p className="text-sm text-gray-500">
//                                         All tiers include our advanced security
//                                         features
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 ) : null}

//                 <DialogFooter>
//                     {!loading && !error && tierDetail && (
//                         <>
//                             <Button
//                                 variant="outline"
//                                 onClick={() => onOpenChange(false)}
//                             >
//                                 Cancel
//                             </Button>
//                             <Button onClick={handleRent} disabled={rentLoading}>
//                                 {rentLoading
//                                     ? 'Processing...'
//                                     : `Rent ${tierDetail.name} Tier`}
//                             </Button>
//                         </>
//                     )}
//                 </DialogFooter>
//             </DialogContent>
//         </Dialog>
//     );
// };
