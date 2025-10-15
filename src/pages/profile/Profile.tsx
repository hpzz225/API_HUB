// import {
//     Loader2,
//     RefreshCw,
//     User,
//     UserCheck,
//     Check,
//     X,
//     Mail,
//     Home,
//     CalendarIcon,
//     CreditCard,
//     ExternalLink,
//     AlertCircle,
// } from 'lucide-react';
// import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardHeader,
//     CardTitle,
// } from '@/components/ui/card';
// import { Separator } from '@/components/ui/separator';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { useProfile } from '@/hooks/use-profile';
// import ProfileEditForm from '@/components/profile/ProfileEditForm';
// import { Alert, AlertDescription } from '@/components/ui/alert';
// import { store } from '@/store/store';
// import { handleErrorApi } from '@/lib/utils';
// import { toast } from '@/hooks/use-toast';

// const ProfilePage = () => {
//     const { state, actions } = useProfile();
//     const { profile, message, isLoading, error, isFetching } = state;
//     const { refetch } = actions;

//     const formatDate = (dateString: string) =>
//         new Date(dateString).toLocaleDateString('en-US', {
//             year: 'numeric',
//             month: 'long',
//             day: 'numeric',
//         });

//     const handleStripeOnboarding = async () => {
//         try {
//             const response = await fetch(
//                 'https://apihub-official.duckdns.org/api/stripe/onboarding',
//                 {
//                     method: 'GET',
//                     headers: {
//                         Authorization: `Bearer ${store.getState().auth.token}`,
//                     },
//                 }
//             );
//             const result = await response.json();
//             if (result.success && result.data) {
//                 window.location.href = result.data;
//             } else {
//                 toast({
//                     title: 'Error',
//                     description:
//                         result.message ||
//                         'Failed to fetch Stripe onboarding link.',
//                     variant: 'destructive',
//                 });
//             }
//         } catch (err) {
//             console.error('Error fetching Stripe onboarding link:', err);
//             toast({
//                 title: 'Error',
//                 description:
//                     'Failed to fetch Stripe onboarding link. Please try again.',
//                 variant: 'destructive',
//             });
//         }
//     };

//     const handleStripeManage = async () => {
//         if (!isStripeComplete) {
//             toast({
//                 title: 'Incomplete Onboarding',
//                 description:
//                     'Please complete Stripe onboarding to manage your account.',
//                 variant: 'destructive',
//             });
//             handleStripeOnboarding();
//             return;
//         }
//         try {
//             const response = await fetch(
//                 'https://apihub-official.duckdns.org/api/stripe/login-link',
//                 {
//                     method: 'GET',
//                     headers: {
//                         Authorization: `Bearer ${store.getState().auth.token}`,
//                     },
//                 }
//             );
//             const result = await response.json();
//             if (result.success && result.data) {
//                 window.location.href = result.data;
//             } else {
//                 toast({
//                     title: 'Error',
//                     description:
//                         result.message || 'Failed to get Stripe login link.',
//                     variant: 'destructive',
//                 });
//             }
//         } catch (err) {
//             console.error('Error fetching Stripe login link:', err);
//             handleErrorApi(err);
//         }
//     };

//     const isStripeIncompleteMessage = (msg: string) => {
//         const lowerMsg = msg?.toLowerCase() || '';
//         return lowerMsg.includes('incomplete');
//     };

//     const isAddressIncompleteMessage = (msg: string) => {
//         const lowerMsg = msg?.toLowerCase() || '';
//         return lowerMsg.includes('address') && lowerMsg.includes('incomplete');
//     };

//     // Kiểm tra địa chỉ trực tiếp
//     const isAddressIncomplete =
//         !profile?.address?.street || !profile?.address?.city;

//     const isStripeComplete =
//         profile?.stripeAccountId && !isStripeIncompleteMessage(message);

//     if (isLoading) {
//         return (
//             <div className="flex items-center justify-center min-h-[400px]">
//                 <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
//             </div>
//         );
//     }

//     if (error || !profile) {
//         return (
//             <div className="container mx-auto px-4 pt-[calc(65px+2rem)] pb-8">
//                 <div className="text-center py-12">
//                     <p className="text-gray-500">
//                         {error?.message || 'No profile data available'}
//                     </p>
//                     <Button
//                         variant="outline"
//                         onClick={() => refetch()}
//                         disabled={isFetching}
//                     >
//                         {isFetching ? (
//                             <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//                         ) : (
//                             <RefreshCw className="h-4 w-4 mr-2" />
//                         )}
//                         Refresh
//                     </Button>
//                 </div>
//             </div>
//         );
//     }

//     console.log('message', message);
//     console.log('profile', profile);

//     return (
//         <div className="container mx-auto px-4 mt-20 pb-8">
//             <div className="relative bg-gradient-to-r from-gray-800 to-black rounded-lg p-6 mb-8">
//                 <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
//                     <Avatar className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-white">
//                         <AvatarImage
//                             src={
//                                 profile.profilePictureUrl ??
//                                 '/default-avatar.png'
//                             }
//                             alt={profile.username}
//                         />
//                         <AvatarFallback className="text-3xl bg-gray-700 text-white">
//                             {profile.username.substring(0, 2).toUpperCase()}
//                         </AvatarFallback>
//                     </Avatar>
//                     <div className="text-center sm:text-left flex-1">
//                         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//                             <div>
//                                 <h1 className="text-3xl font-bold text-white">
//                                     {profile.fullName}
//                                 </h1>
//                                 <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
//                                     <User className="h-4 w-4" />
//                                     <span>@{profile.username}</span>
//                                 </div>
//                                 <div className="flex gap-2 mt-3 justify-center md:justify-start flex-wrap">
//                                     <Badge
//                                         variant="secondary"
//                                         className="text-primary border-none"
//                                     >
//                                         {profile.role}
//                                     </Badge>
//                                     {profile.isVerified && (
//                                         <Badge className="bg-green-500/20 text-green-500 border-none hover:bg-green-900">
//                                             <UserCheck className="h-3 w-3 mr-1" />{' '}
//                                             Verified
//                                         </Badge>
//                                     )}
//                                     {profile.isAllowedToSubmitAPI ? (
//                                         <Badge className="bg-blue-500/20 text-blue-500 border-none">
//                                             <Check className="h-3 w-3 mr-1" />{' '}
//                                             Allowed To Submit API
//                                         </Badge>
//                                     ) : (
//                                         <Badge
//                                             variant="outline"
//                                             className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
//                                         >
//                                             <X className="h-3 w-3 mr-1" /> Not
//                                             Allowed To Submit API
//                                         </Badge>
//                                     )}
//                                     {profile.stripeAccountId ? (
//                                         <Badge className="bg-purple-500/20 text-purple-500 border-none">
//                                             <Check className="h-3 w-3 mr-1" />{' '}
//                                             Stripe Connected
//                                         </Badge>
//                                     ) : (
//                                         <Badge
//                                             variant="outline"
//                                             className="bg-red-500/10 text-red-500 border-red-500/20"
//                                         >
//                                             <X className="h-3 w-3 mr-1" />{' '}
//                                             Stripe Not Connected
//                                         </Badge>
//                                     )}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             <Tabs defaultValue="profile" className="w-full">
//                 <TabsList className="mb-6 grid grid-cols-2 max-w-md">
//                     <TabsTrigger value="profile">Profile</TabsTrigger>
//                     <TabsTrigger value="payments">Payments</TabsTrigger>
//                 </TabsList>

//                 <TabsContent value="profile" className="min-h-[400px]">
//                     {message && isAddressIncompleteMessage(message) && (
//                         <Alert variant="destructive" className="mb-4">
//                             <AlertCircle className="h-4 w-4" />
//                             <AlertDescription>
//                                 {message} Please update your profile
//                                 information.
//                             </AlertDescription>
//                         </Alert>
//                     )}
//                     {isAddressIncomplete &&
//                         !isAddressIncompleteMessage(message) && (
//                             <Alert variant="destructive" className="mb-4">
//                                 <AlertCircle className="h-4 w-4" />
//                                 <AlertDescription>
//                                     Address is incomplete. Please provide street
//                                     and city.
//                                 </AlertDescription>
//                             </Alert>
//                         )}
//                     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//                         <div className="lg:col-span-1">
//                             <Card className="h-full">
//                                 <CardContent className="p-6">
//                                     <h2 className="text-xl font-semibold mb-4">
//                                         Profile Information
//                                     </h2>
//                                     <div className="space-y-4">
//                                         <div className="flex items-center gap-3">
//                                             <Mail className="h-5 w-5 text-gray-500" />
//                                             <div>
//                                                 <p className="text-sm text-gray-500">
//                                                     Email
//                                                 </p>
//                                                 <p className="font-medium">
//                                                     {profile.email}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-3">
//                                             <Home className="h-5 w-5 text-gray-500" />
//                                             <div>
//                                                 <p className="text-sm text-gray-500">
//                                                     Address
//                                                 </p>
//                                                 <p className="font-medium">
//                                                     {profile.address
//                                                         ? `${profile.address.street}, ${profile.address.city}, ${profile.address.country}`
//                                                         : 'Not provided'}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                         <Separator />
//                                         <div className="flex items-center gap-3">
//                                             <CalendarIcon className="h-5 w-5 text-gray-500" />
//                                             <div>
//                                                 <p className="text-sm text-gray-500">
//                                                     Member since
//                                                 </p>
//                                                 <p className="font-medium">
//                                                     {formatDate(
//                                                         profile.createdAt
//                                                     )}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-3">
//                                             <CalendarIcon className="h-5 w-5 text-gray-500" />
//                                             <div>
//                                                 <p className="text-sm text-gray-500">
//                                                     Last login
//                                                 </p>
//                                                 <p className="font-medium">
//                                                     {profile.lastLoginAt
//                                                         ? formatDate(
//                                                               profile.lastLoginAt
//                                                           )
//                                                         : 'Never'}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </CardContent>
//                             </Card>
//                         </div>
//                         <div className="lg:col-span-2">
//                             <Card className="h-full">
//                                 <CardContent className="p-6">
//                                     <h2 className="text-xl font-semibold mb-4">
//                                         Edit Profile
//                                     </h2>
//                                     <ProfileEditForm
//                                         profile={profile}
//                                         refetch={refetch}
//                                         isFetching={isFetching}
//                                     />
//                                 </CardContent>
//                             </Card>
//                         </div>
//                     </div>
//                 </TabsContent>

//                 <TabsContent value="payments" className="min-h-[400px]">
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                         <div className="md:col-span-1">
//                             <Card className="h-full">
//                                 <CardHeader>
//                                     <CardTitle className="flex items-center gap-2">
//                                         <CreditCard className="h-5 w-5" />
//                                         Payment Status
//                                     </CardTitle>
//                                     <CardDescription>
//                                         Manage your payment settings and Stripe
//                                         account
//                                     </CardDescription>
//                                 </CardHeader>
//                                 <CardContent>
//                                     <div className="space-y-4">
//                                         <div className="flex items-center justify-between">
//                                             <span className="text-sm font-medium">
//                                                 Stripe Connection
//                                             </span>
//                                             {profile.stripeAccountId ? (
//                                                 <Badge className="bg-green-500/20 text-green-500 border-none">
//                                                     <Check className="h-3 w-3 mr-1" />{' '}
//                                                     Connected
//                                                 </Badge>
//                                             ) : (
//                                                 <Badge
//                                                     variant="outline"
//                                                     className="bg-red-500/10 text-red-500 border-red-500/20"
//                                                 >
//                                                     <X className="h-3 w-3 mr-1" />{' '}
//                                                     Not Connected
//                                                 </Badge>
//                                             )}
//                                         </div>
//                                         {profile.stripeAccountId && (
//                                             <div className="pt-2">
//                                                 <p className="text-sm text-gray-500 mb-1">
//                                                     Account ID
//                                                 </p>
//                                                 <p className="font-mono text-xs bg-gray-100 p-2 rounded-md overflow-x-auto">
//                                                     {profile.stripeAccountId}
//                                                 </p>
//                                             </div>
//                                         )}
//                                     </div>
//                                 </CardContent>
//                             </Card>
//                         </div>
//                         <div className="md:col-span-2">
//                             <Card>
//                                 <CardHeader>
//                                     <CardTitle>Stripe Integration</CardTitle>
//                                     <CardDescription>
//                                         {profile.stripeAccountId
//                                             ? 'Manage your existing Stripe connection'
//                                             : 'Connect your account with Stripe to receive payments'}
//                                     </CardDescription>
//                                 </CardHeader>
//                                 <CardContent className="space-y-4">
//                                     {isAddressIncomplete && (
//                                         <Alert className="bg-amber-50 border-amber-200">
//                                             <AlertCircle className="h-4 w-4 text-amber-600" />
//                                             <AlertDescription className="text-amber-800">
//                                                 Address is incomplete. Please
//                                                 update your profile information
//                                                 before connecting to Stripe.
//                                             </AlertDescription>
//                                         </Alert>
//                                     )}
//                                     {profile.stripeAccountId &&
//                                         !isStripeComplete && (
//                                             <Alert
//                                                 variant="destructive"
//                                                 className="bg-amber-50 border-amber-200"
//                                             >
//                                                 <AlertCircle className="h-4 w-4 text-amber-600" />
//                                                 <AlertDescription className="text-amber-800">
//                                                     Your Stripe profile is
//                                                     incomplete. Please complete
//                                                     the onboarding process to
//                                                     enable payments.
//                                                 </AlertDescription>
//                                             </Alert>
//                                         )}
//                                     {profile.stripeAccountId ? (
//                                         <div className="space-y-4">
//                                             <p className="text-sm text-gray-600">
//                                                 Your account is connected to
//                                                 Stripe.{' '}
//                                                 {isStripeComplete
//                                                     ? 'You can manage your payment settings and view your transaction history through the Stripe dashboard.'
//                                                     : 'Complete the onboarding process to fully enable payments.'}
//                                             </p>
//                                             <div className="flex flex-col sm:flex-row gap-4">
//                                                 <Button
//                                                     variant="outline"
//                                                     className="flex items-center gap-2"
//                                                     onClick={
//                                                         isStripeComplete
//                                                             ? handleStripeManage
//                                                             : handleStripeOnboarding
//                                                     }
//                                                 >
//                                                     <ExternalLink className="h-4 w-4" />
//                                                     {isStripeComplete
//                                                         ? 'Manage Stripe'
//                                                         : 'Complete Stripe Onboarding'}
//                                                 </Button>
//                                             </div>
//                                         </div>
//                                     ) : (
//                                         <div className="space-y-4">
//                                             <p className="text-sm text-gray-600">
//                                                 Connect your account with Stripe
//                                                 to receive payments from
//                                                 customers. This will allow you
//                                                 to:
//                                             </p>
//                                             <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
//                                                 <li>
//                                                     Receive payments for your
//                                                     API services
//                                                 </li>
//                                                 <li>
//                                                     Track your earnings and
//                                                     transaction history
//                                                 </li>
//                                                 <li>
//                                                     Manage payouts to your bank
//                                                     account
//                                                 </li>
//                                             </ul>
//                                             <Button
//                                                 onClick={handleStripeOnboarding}
//                                                 className="w-full sm:w-auto"
//                                                 disabled={isAddressIncomplete}
//                                             >
//                                                 <CreditCard className="h-4 w-4 mr-2" />
//                                                 Connect with Stripe
//                                             </Button>
//                                             {isAddressIncomplete && (
//                                                 <p className="text-xs text-amber-600">
//                                                     Please update your profile
//                                                     information before
//                                                     connecting to Stripe.
//                                                 </p>
//                                             )}
//                                         </div>
//                                     )}
//                                 </CardContent>
//                             </Card>
//                         </div>
//                     </div>
//                 </TabsContent>
//             </Tabs>
//         </div>
//     );
// };

// export default ProfilePage;
// // 'use client';

// // import {
// //     Loader2,
// //     RefreshCw,
// //     User,
// //     UserCheck,
// //     Check,
// //     X,
// //     Mail,
// //     Home,
// //     CalendarIcon,
// //     CreditCard,
// //     ExternalLink,
// //     AlertCircle,
// // } from 'lucide-react';
// // import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
// // import { Badge } from '@/components/ui/badge';
// // import { Button } from '@/components/ui/button';
// // import {
// //     Card,
// //     CardContent,
// //     CardDescription,
// //     CardHeader,
// //     CardTitle,
// // } from '@/components/ui/card';
// // import { Separator } from '@/components/ui/separator';
// // import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// // import { useProfile } from '@/hooks/use-profile';
// // import ProfileEditForm from '@/components/profile/ProfileEditForm';
// // import { Alert, AlertDescription } from '@/components/ui/alert';
// // import { store } from '@/store/store';

// // const ProfilePage = () => {
// //     const { state, actions } = useProfile();
// //     const { profile, message, isLoading, error, isFetching } = state;
// //     const { refetch } = actions;

// //     const formatDate = (dateString: string) =>
// //         new Date(dateString).toLocaleDateString('en-US', {
// //             year: 'numeric',
// //             month: 'long',
// //             day: 'numeric',
// //         });

// //     const handleStripeOnboarding = async () => {
// //         try {
// //             const response = await fetch(
// //                 'https://apihub-official.duckdns.org/api/stripe/onboarding',
// //                 {
// //                     method: 'GET',
// //                     headers: {
// //                         Authorization: `Bearer ${store.getState().auth.token}`,
// //                     },
// //                 }
// //             );
// //             const result = await response.json();
// //             if (result.success && result.data) {
// //                 window.location.href = result.data;
// //             }
// //         } catch (err) {
// //             console.error('Error fetching Stripe onboarding link:', err);
// //         }
// //     };

// //     const handleStripeManage = async () => {
// //         try {
// //             const response = await fetch(
// //                 'https://apihub-official.duckdns.org/api/stripe/login-link',
// //                 {
// //                     method: 'GET',
// //                     headers: {
// //                         Authorization: `Bearer ${store.getState().auth.token}`,
// //                     },
// //                 }
// //             );
// //             const result = await response.json();
// //             if (result.success && result.data) {
// //                 window.location.href = result.data;
// //             } else {
// //                 console.error(
// //                     'Failed to get Stripe login link:',
// //                     result.message
// //                 );
// //             }
// //         } catch (err) {
// //             console.error('Error fetching Stripe login link:', err);
// //         }
// //     };

// //     const isStripeIncompleteMessage = (msg: string) => {
// //         const lowerMsg = msg?.toLowerCase() || '';
// //         return lowerMsg.includes('stripe') && lowerMsg.includes('incomplete');
// //     };

// //     // Thêm hàm kiểm tra thông báo liên quan đến địa chỉ
// //     const isAddressIncompleteMessage = (msg: string) => {
// //         const lowerMsg = msg?.toLowerCase() || '';
// //         return lowerMsg.includes('address') && lowerMsg.includes('incomplete');
// //     };

// //     if (isLoading) {
// //         return (
// //             <div className="flex items-center justify-center min-h-[400px]">
// //                 <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
// //             </div>
// //         );
// //     }

// //     if (error || !profile) {
// //         return (
// //             <div className="container mx-auto px-4 pt-[calc(65px+2rem)] pb-8">
// //                 <div className="text-center py-12">
// //                     <p className="text-gray-500">
// //                         {error?.message || 'No profile data available'}
// //                     </p>
// //                     <Button
// //                         variant="outline"
// //                         onClick={() => refetch()}
// //                         disabled={isFetching}
// //                     >
// //                         {isFetching ? (
// //                             <Loader2 className="h-4 w-4 mr-2 animate-spin" />
// //                         ) : (
// //                             <RefreshCw className="h-4 w-4 mr-2" />
// //                         )}
// //                         Refresh
// //                     </Button>
// //                 </div>
// //             </div>
// //         );
// //     }

// //     const isStripeComplete =
// //         profile.stripeAccountId &&
// //         (!message || !isStripeIncompleteMessage(message));

// //     return (
// //         <div className="container mx-auto px-4 mt-20 pb-8">
// //             <div className="relative bg-gradient-to-r from-gray-800 to-black rounded-lg p-6 mb-8">
// //                 <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
// //                     <Avatar className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-white">
// //                         <AvatarImage
// //                             src={
// //                                 profile.profilePictureUrl ??
// //                                 ('/default-avatar.png' || '/placeholder.svg')
// //                             }
// //                             alt={profile.username}
// //                         />
// //                         <AvatarFallback className="text-3xl bg-gray-700 text-white">
// //                             {profile.username.substring(0, 2).toUpperCase()}
// //                         </AvatarFallback>
// //                     </Avatar>
// //                     <div className="text-center sm:text-left flex-1">
// //                         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
// //                             <div>
// //                                 <h1 className="text-3xl font-bold text-white">
// //                                     {profile.fullName}
// //                                 </h1>
// //                                 <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
// //                                     <User className="h-4 w-4" />
// //                                     <span>@{profile.username}</span>
// //                                 </div>
// //                                 <div className="flex gap-2 mt-3 justify-center md:justify-start flex-wrap">
// //                                     <Badge
// //                                         variant="secondary"
// //                                         className="text-primary border-none"
// //                                     >
// //                                         {profile.role}
// //                                     </Badge>
// //                                     {profile.isVerified && (
// //                                         <Badge className="bg-green-500/20 text-green-500 border-none hover:bg-green-900">
// //                                             <UserCheck className="h-3 w-3 mr-1" />{' '}
// //                                             Verified
// //                                         </Badge>
// //                                     )}
// //                                     {profile.isAllowedToSubmitAPI ? (
// //                                         <Badge className="bg-blue-500/20 text-blue-500 border-none">
// //                                             <Check className="h-3 w-3 mr-1" />{' '}
// //                                             Allowed To Submit API
// //                                         </Badge>
// //                                     ) : (
// //                                         <Badge
// //                                             variant="outline"
// //                                             className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
// //                                         >
// //                                             <X className="h-3 w-3 mr-1" /> Not
// //                                             Not Allowed To Submit API
// //                                         </Badge>
// //                                     )}
// //                                     {profile.stripeAccountId ? (
// //                                         <Badge className="bg-purple-500/20 text-purple-500 border-none">
// //                                             <Check className="h-3 w-3 mr-1" />{' '}
// //                                             Stripe Connected
// //                                         </Badge>
// //                                     ) : (
// //                                         <Badge
// //                                             variant="outline"
// //                                             className="bg-red-500/10 text-red-500 border-red-500/20"
// //                                         >
// //                                             <X className="h-3 w-3 mr-1" />{' '}
// //                                             Stripe Not Connected
// //                                         </Badge>
// //                                     )}
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     </div>
// //                 </div>
// //             </div>

// //             <Tabs defaultValue="profile" className="w-full">
// //                 <TabsList className="mb-6 grid grid-cols-2 max-w-md">
// //                     <TabsTrigger value="profile">Profile</TabsTrigger>
// //                     <TabsTrigger value="payments">Payments</TabsTrigger>
// //                 </TabsList>

// //                 <TabsContent value="profile" className="min-h-[400px]">
// //                     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
// //                         <div className="lg:col-span-1">
// //                             <Card className="h-full">
// //                                 <CardContent className="p-6">
// //                                     <h2 className="text-xl font-semibold mb-4">
// //                                         Profile Information
// //                                     </h2>
// //                                     <div className="space-y-4">
// //                                         <div className="flex items-center gap-3">
// //                                             <Mail className="h-5 w-5 text-gray-500" />
// //                                             <div>
// //                                                 <p className="text-sm text-gray-500">
// //                                                     Email
// //                                                 </p>
// //                                                 <p className="font-medium">
// //                                                     {profile.email}
// //                                                 </p>
// //                                             </div>
// //                                         </div>
// //                                         <div className="flex items-center gap-3">
// //                                             <Home className="h-5 w-5 text-gray-500" />
// //                                             <div>
// //                                                 <p className="text-sm text-gray-500">
// //                                                     Address
// //                                                 </p>
// //                                                 <p className="font-medium">
// //                                                     {profile.address
// //                                                         ? `${profile.address.street}, ${profile.address.city}, ${profile.address.country}`
// //                                                         : 'Not provided'}
// //                                                 </p>
// //                                             </div>
// //                                         </div>
// //                                         <Separator />
// //                                         <div className="flex items-center gap-3">
// //                                             <CalendarIcon className="h-5 w-5 text-gray-500" />
// //                                             <div>
// //                                                 <p className="text-sm text-gray-500">
// //                                                     Member since
// //                                                 </p>
// //                                                 <p className="font-medium">
// //                                                     {formatDate(
// //                                                         profile.createdAt
// //                                                     )}
// //                                                 </p>
// //                                             </div>
// //                                         </div>
// //                                         <div className="flex items-center gap-3">
// //                                             <CalendarIcon className="h-5 w-5 text-gray-500" />
// //                                             <div>
// //                                                 <p className="text-sm text-gray-500">
// //                                                     Last login
// //                                                 </p>
// //                                                 <p className="font-medium">
// //                                                     {profile.lastLoginAt
// //                                                         ? formatDate(
// //                                                               profile.lastLoginAt
// //                                                           )
// //                                                         : 'Never'}
// //                                                 </p>
// //                                             </div>
// //                                         </div>
// //                                     </div>
// //                                 </CardContent>
// //                             </Card>
// //                         </div>
// //                         <div className="lg:col-span-2">
// //                             <Card className="h-full">
// //                                 <CardContent className="p-6">
// //                                     <h2 className="text-xl font-semibold mb-4">
// //                                         Edit Profile
// //                                     </h2>
// //                                     <ProfileEditForm
// //                                         profile={profile}
// //                                         refetch={refetch}
// //                                         isFetching={isFetching}
// //                                     />
// //                                 </CardContent>
// //                             </Card>
// //                         </div>
// //                     </div>
// //                 </TabsContent>

// //                 <TabsContent value="payments" className="min-h-[400px]">
// //                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
// //                         <div className="md:col-span-1">
// //                             <Card className="h-full">
// //                                 <CardHeader>
// //                                     <CardTitle className="flex items-center gap-2">
// //                                         <CreditCard className="h-5 w-5" />
// //                                         Payment Status
// //                                     </CardTitle>
// //                                     <CardDescription>
// //                                         Manage your payment settings and Stripe
// //                                         account
// //                                     </CardDescription>
// //                                 </CardHeader>
// //                                 <CardContent>
// //                                     <div className="space-y-4">
// //                                         <div className="flex items-center justify-between">
// //                                             <span className="text-sm font-medium">
// //                                                 Stripe Connection
// //                                             </span>
// //                                             {profile.stripeAccountId ? (
// //                                                 <Badge className="bg-green-500/20 text-green-500 border-none">
// //                                                     <Check className="h-3 w-3 mr-1" />{' '}
// //                                                     Connected
// //                                                 </Badge>
// //                                             ) : (
// //                                                 <Badge
// //                                                     variant="outline"
// //                                                     className="bg-red-500/10 text-red-500 border-red-500/20"
// //                                                 >
// //                                                     <X className="h-3 w-3 mr-1" />{' '}
// //                                                     Not Connected
// //                                                 </Badge>
// //                                             )}
// //                                         </div>

// //                                         {profile.stripeAccountId && (
// //                                             <div className="pt-2">
// //                                                 <p className="text-sm text-gray-500 mb-1">
// //                                                     Account ID
// //                                                 </p>
// //                                                 <p className="font-mono text-xs bg-gray-100 p-2 rounded-md overflow-x-auto">
// //                                                     {profile.stripeAccountId}
// //                                                 </p>
// //                                             </div>
// //                                         )}
// //                                     </div>
// //                                 </CardContent>
// //                             </Card>
// //                         </div>

// //                         <div className="md:col-span-2">
// //                             <Card>
// //                                 <CardHeader>
// //                                     <CardTitle>Stripe Integration</CardTitle>
// //                                     <CardDescription>
// //                                         {profile.stripeAccountId
// //                                             ? 'Manage your existing Stripe connection'
// //                                             : 'Connect your account with Stripe to receive payments'}
// //                                     </CardDescription>
// //                                 </CardHeader>
// //                                 <CardContent className="space-y-4">
// //                                     {/* Hiển thị thông báo về địa chỉ không đầy đủ */}
// //                                     {message &&
// //                                         isAddressIncompleteMessage(message) && (
// //                                             <Alert className="bg-amber-50 border-amber-200">
// //                                                 <AlertCircle className="h-4 w-4 text-amber-600" />
// //                                                 <AlertDescription className="text-amber-800">
// //                                                     {message} Please update your
// //                                                     profile information before
// //                                                     connecting to Stripe.
// //                                                 </AlertDescription>
// //                                             </Alert>
// //                                         )}

// //                                     {/* Hiển thị thông báo về Stripe không đầy đủ */}
// //                                     {message &&
// //                                         isStripeIncompleteMessage(message) && (
// //                                             <Alert
// //                                                 variant="destructive"
// //                                                 className="bg-amber-50 border-amber-200"
// //                                             >
// //                                                 <AlertCircle className="h-4 w-4 text-amber-600" />
// //                                                 <AlertDescription className="text-amber-800">
// //                                                     Your Stripe profile is
// //                                                     incomplete. Please complete
// //                                                     the onboarding process to
// //                                                     enable payments.
// //                                                 </AlertDescription>
// //                                             </Alert>
// //                                         )}

// //                                     {profile.stripeAccountId ? (
// //                                         <div className="space-y-4">
// //                                             <p className="text-sm text-gray-600">
// //                                                 Your account is connected to
// //                                                 Stripe.{' '}
// //                                                 {isStripeComplete
// //                                                     ? 'You can manage your payment settings and view your transaction history through the Stripe dashboard.'
// //                                                     : 'Complete the onboarding process to fully enable payments.'}
// //                                             </p>

// //                                             <div className="flex flex-col sm:flex-row gap-4">
// //                                                 <Button
// //                                                     variant="outline"
// //                                                     className="flex items-center gap-2"
// //                                                     onClick={
// //                                                         isStripeComplete
// //                                                             ? handleStripeManage
// //                                                             : handleStripeOnboarding
// //                                                     }
// //                                                 >
// //                                                     <ExternalLink className="h-4 w-4" />
// //                                                     {isStripeComplete
// //                                                         ? 'Manage Stripe'
// //                                                         : 'Complete Stripe Onboarding'}
// //                                                 </Button>
// //                                             </div>
// //                                         </div>
// //                                     ) : (
// //                                         <div className="space-y-4">
// //                                             {/* Nếu địa chỉ không đầy đủ, vô hiệu hóa nút Connect with Stripe */}
// //                                             <p className="text-sm text-gray-600">
// //                                                 Connect your account with Stripe
// //                                                 to receive payments from
// //                                                 customers. This will allow you
// //                                                 to:
// //                                             </p>

// //                                             <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
// //                                                 <li>
// //                                                     Receive payments for your
// //                                                     API services
// //                                                 </li>
// //                                                 <li>
// //                                                     Track your earnings and
// //                                                     transaction history
// //                                                 </li>
// //                                                 <li>
// //                                                     Manage payouts to your bank
// //                                                     account
// //                                                 </li>
// //                                             </ul>

// //                                             <Button
// //                                                 onClick={handleStripeOnboarding}
// //                                                 className="w-full sm:w-auto"
// //                                                 disabled={isAddressIncompleteMessage(
// //                                                     message
// //                                                 )}
// //                                             >
// //                                                 <CreditCard className="h-4 w-4 mr-2" />
// //                                                 Connect with Stripe
// //                                             </Button>

// //                                             {isAddressIncompleteMessage(
// //                                                 message
// //                                             ) && (
// //                                                 <p className="text-xs text-amber-600">
// //                                                     Please update your profile
// //                                                     information before
// //                                                     connecting to Stripe.
// //                                                 </p>
// //                                             )}
// //                                         </div>
// //                                     )}
// //                                 </CardContent>
// //                             </Card>
// //                         </div>
// //                     </div>
// //                 </TabsContent>
// //             </Tabs>
// //         </div>
// //     );
// // };

// // export default ProfilePage;
'use client';

import {
    Loader2,
    RefreshCw,
    User,
    UserCheck,
    Check,
    X,
    Mail,
    Home,
    CalendarIcon,
    CreditCard,
    ExternalLink,
    AlertCircle,
    Edit,
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useProfile } from '@/hooks/use-profile';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import ProfileEditForm from '@/components/profile/ProfileEditForm';

const ProfilePage = () => {
    const { state, actions } = useProfile();
    const { profile, message, isLoading, isError, error, isFetching } = state;
    const { refetch } = actions;
    const [activeTab, setActiveTab] = useState('profile');
    const { toast } = useToast();

    const formatDate = (dateString: string) =>
        new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });

    // Helper functions to determine the current state
    const isAddressIncomplete = (address = profile?.address) => {
        return !address || !address.street || !address.city || !address.country;
    };

    const isAddressIncompleteMessage = (msg: string) => {
        const lowerMsg = msg?.toLowerCase() || '';
        return lowerMsg.includes('address') && lowerMsg.includes('incomplete');
    };

    const isStripeIncompleteMessage = (msg: string) => {
        const lowerMsg = msg?.toLowerCase() || '';
        return lowerMsg.includes('stripe') && lowerMsg.includes('incomplete');
    };

    // Determine the current Stripe status
    const getStripeStatus = () => {
        if (!profile?.stripeAccountId) {
            return 'NOT_CONNECTED';
        } else if (isStripeIncompleteMessage(message!)) {
            return 'INCOMPLETE_ONBOARDING';
        } else if (isAddressIncompleteMessage(message!)) {
            return 'INCOMPLETE_ADDRESS';
        } else {
            return 'COMPLETE';
        }
    };

    const handleStripeOnboarding = () => {
        // Check if address is complete before proceeding
        if (isAddressIncomplete(profile?.address)) {
            toast({
                title: 'Address Required',
                description:
                    'Please complete your address information before connecting to Stripe.',
                variant: 'destructive',
            });
            setActiveTab('profile');
            return;
        }

        // Use the mutation from the hook
        actions.stripeOnboarding.mutate();
    };

    const handleStripeManage = () => {
        // If onboarding is incomplete, redirect to onboarding instead
        if (isStripeIncompleteMessage(message || '')) {
            handleStripeOnboarding();
            return;
        }

        // If address is incomplete, show error and redirect to profile tab
        if (isAddressIncompleteMessage(message || '')) {
            toast({
                title: 'Address Required',
                description:
                    'Please complete your address information before managing your Stripe account.',
                variant: 'destructive',
            });
            setActiveTab('profile');
            return;
        }

        // Use the mutation from the hook
        actions.stripeLogin.mutate();
    };

    // Render the appropriate Stripe UI based on the current status
    const renderStripeUI = () => {
        const status = getStripeStatus();
        const isStripeLoading =
            actions.stripeOnboarding.isPending || actions.stripeLogin.isPending;

        switch (status) {
            case 'NOT_CONNECTED':
                return (
                    <div className="space-y-4">
                        {isAddressIncomplete(profile?.address) && (
                            <Alert className="bg-amber-50 border-amber-200">
                                <AlertCircle className="h-4 w-4 text-amber-600" />
                                <AlertDescription className="text-amber-800">
                                    Please complete your address information
                                    before connecting to Stripe.
                                </AlertDescription>
                            </Alert>
                        )}

                        <p className="text-sm text-gray-600">
                            Connect your account with Stripe to receive payments
                            from customers. This will allow you to:
                        </p>

                        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
                            <li>Receive payments for your API services</li>
                            <li>Track your earnings and transaction history</li>
                            <li>Manage payouts to your bank account</li>
                        </ul>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button
                                onClick={handleStripeOnboarding}
                                disabled={
                                    isAddressIncomplete(profile?.address) ||
                                    isStripeLoading
                                }
                                className="w-full sm:w-auto"
                            >
                                {isStripeLoading ? (
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                ) : (
                                    <CreditCard className="h-4 w-4 mr-2" />
                                )}
                                Connect with Stripe
                            </Button>

                            {isAddressIncomplete(profile?.address) && (
                                <Button
                                    variant="outline"
                                    onClick={() => setActiveTab('profile')}
                                    className="w-full sm:w-auto"
                                >
                                    <Edit className="h-4 w-4 mr-2" />
                                    Update Profile
                                </Button>
                            )}
                        </div>
                    </div>
                );

            case 'INCOMPLETE_ADDRESS':
                return (
                    <div className="space-y-4">
                        <Alert className="bg-amber-50 border-amber-200">
                            <AlertCircle className="h-4 w-4 text-amber-600" />
                            <AlertDescription className="text-amber-800">
                                {message ||
                                    'Your address information is incomplete. Please update your profile.'}
                            </AlertDescription>
                        </Alert>

                        <p className="text-sm text-gray-600">
                            Your Stripe account requires complete address
                            information. Please update your profile before
                            managing your Stripe account.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button
                                variant="default"
                                onClick={() => setActiveTab('profile')}
                                className="w-full sm:w-auto"
                            >
                                <Edit className="h-4 w-4 mr-2" />
                                Update Profile
                            </Button>

                            <Button
                                variant="outline"
                                onClick={handleStripeOnboarding}
                                disabled={isStripeLoading}
                                className="w-full sm:w-auto"
                            >
                                {isStripeLoading ? (
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                ) : (
                                    <ExternalLink className="h-4 w-4 mr-2" />
                                )}
                                Try Stripe Onboarding
                            </Button>
                        </div>
                    </div>
                );

            case 'INCOMPLETE_ONBOARDING':
                return (
                    <div className="space-y-4">
                        <Alert className="bg-amber-50 border-amber-200">
                            <AlertCircle className="h-4 w-4 text-amber-600" />
                            <AlertDescription className="text-amber-800">
                                Your Stripe profile is incomplete. Please
                                complete the onboarding process to enable
                                payments.
                            </AlertDescription>
                        </Alert>

                        <p className="text-sm text-gray-600">
                            Your account is connected to Stripe, but the
                            onboarding process is not complete. Please complete
                            the onboarding to fully enable payments.
                        </p>

                        <Button
                            onClick={handleStripeOnboarding}
                            disabled={isStripeLoading}
                            className="w-full sm:w-auto"
                        >
                            {isStripeLoading ? (
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                                <ExternalLink className="h-4 w-4 mr-2" />
                            )}
                            Complete Stripe Onboarding
                        </Button>
                    </div>
                );

            case 'COMPLETE':
                return (
                    <div className="space-y-4">
                        <p className="text-sm text-gray-600">
                            Your account is connected to Stripe. You can manage
                            your payment settings and view your transaction
                            history through the Stripe dashboard.
                        </p>

                        <Button
                            variant="outline"
                            onClick={handleStripeManage}
                            disabled={isStripeLoading}
                            className="w-full sm:w-auto"
                        >
                            {isStripeLoading ? (
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                                <ExternalLink className="h-4 w-4 mr-2" />
                            )}
                            Manage Stripe
                        </Button>
                    </div>
                );

            default:
                return null;
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
            </div>
        );
    }

    if (isError || !profile) {
        return (
            <div className="container mx-auto px-4 pt-[calc(65px+2rem)] pb-8">
                <div className="text-center py-12">
                    <p className="text-gray-500">
                        {error instanceof Error
                            ? error.message
                            : 'No profile data available'}
                    </p>
                    <Button
                        variant="outline"
                        onClick={() => refetch()}
                        disabled={isFetching}
                    >
                        {isFetching ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        ) : (
                            <RefreshCw className="h-4 w-4 mr-2" />
                        )}
                        Refresh
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 mt-20 pb-8">
            <div className="relative bg-gradient-to-r from-gray-800 to-black rounded-lg p-6 mb-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <Avatar className="h-24 w-24 sm:h-32 sm:w-32 border-4 border-white">
                        <AvatarImage
                            src={
                                profile.profilePictureUrl ??
                                '/default-avatar.png'
                            }
                            alt={profile.username}
                        />
                        <AvatarFallback className="text-3xl bg-gray-700 text-white">
                            {profile.username.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div className="text-center sm:text-left flex-1">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                                <h1 className="text-3xl font-bold text-white">
                                    {profile.fullName}
                                </h1>
                                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                                    <User className="h-4 w-4" />
                                    <span>@{profile.username}</span>
                                </div>
                                <div className="flex gap-2 mt-3 justify-center md:justify-start flex-wrap">
                                    <Badge
                                        variant="secondary"
                                        className="text-primary border-none"
                                    >
                                        {profile.role}
                                    </Badge>
                                    {profile.isVerified && (
                                        <Badge className="bg-green-500/20 text-green-500 border-none hover:bg-green-900">
                                            <UserCheck className="h-3 w-3 mr-1" />{' '}
                                            Verified
                                        </Badge>
                                    )}
                                    {profile.isAllowedToSubmitAPI ? (
                                        <Badge className="bg-blue-500/20 text-blue-500 border-none">
                                            <Check className="h-3 w-3 mr-1" />{' '}
                                            Allowed To Submit API
                                        </Badge>
                                    ) : (
                                        <Badge
                                            variant="outline"
                                            className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
                                        >
                                            <X className="h-3 w-3 mr-1" /> Not
                                            Allowed To Submit API
                                        </Badge>
                                    )}
                                    {profile.stripeAccountId ? (
                                        <Badge className="bg-purple-500/20 text-purple-500 border-none">
                                            <Check className="h-3 w-3 mr-1" />{' '}
                                            Stripe Connected
                                        </Badge>
                                    ) : (
                                        <Badge
                                            variant="outline"
                                            className="bg-red-500/10 text-red-500 border-red-500/20"
                                        >
                                            <X className="h-3 w-3 mr-1" />{' '}
                                            Stripe Not Connected
                                        </Badge>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Tabs
                value={activeTab}
                onValueChange={setActiveTab}
                className="w-full"
            >
                <TabsList className="mb-6 grid grid-cols-2 max-w-md">
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="payments">Payments</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="min-h-[400px]">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-1">
                            <Card className="h-full">
                                <CardContent className="p-6">
                                    <h2 className="text-xl font-semibold mb-4">
                                        Profile Information
                                    </h2>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <Mail className="h-5 w-5 text-gray-500" />
                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    Email
                                                </p>
                                                <p className="font-medium">
                                                    {profile.email}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Home className="h-5 w-5 text-gray-500" />
                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    Address
                                                </p>
                                                <p className="font-medium">
                                                    {profile.address &&
                                                    profile.address.street &&
                                                    profile.address.city &&
                                                    profile.address.country
                                                        ? `${profile.address.street}, ${profile.address.city}, ${profile.address.country}`
                                                        : 'Not provided'}
                                                </p>
                                                {isAddressIncomplete(
                                                    profile.address
                                                ) && (
                                                    <p className="text-xs text-amber-600 mt-1">
                                                        Please complete your
                                                        address information
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <Separator />
                                        <div className="flex items-center gap-3">
                                            <CalendarIcon className="h-5 w-5 text-gray-500" />
                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    Member since
                                                </p>
                                                <p className="font-medium">
                                                    {formatDate(
                                                        profile.createdAt
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <CalendarIcon className="h-5 w-5 text-gray-500" />
                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    Last login
                                                </p>
                                                <p className="font-medium">
                                                    {profile.lastLoginAt
                                                        ? formatDate(
                                                              profile.lastLoginAt
                                                          )
                                                        : 'Never'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                        <div className="lg:col-span-2">
                            <Card className="h-full">
                                <CardContent className="p-6">
                                    <h2 className="text-xl font-semibold mb-4">
                                        Edit Profile
                                    </h2>
                                    <ProfileEditForm
                                        profile={profile}
                                        refetch={refetch}
                                        isFetching={isFetching}
                                        updateProfile={actions.updateProfile}
                                    />
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="payments" className="min-h-[400px]">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-1">
                            <Card className="h-full">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <CreditCard className="h-5 w-5" />
                                        Payment Status
                                    </CardTitle>
                                    <CardDescription>
                                        Manage your payment settings and Stripe
                                        account
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium">
                                                Stripe Connection
                                            </span>
                                            {profile.stripeAccountId ? (
                                                <Badge className="bg-green-500/20 text-green-500 border-none">
                                                    <Check className="h-3 w-3 mr-1" />{' '}
                                                    Connected
                                                </Badge>
                                            ) : (
                                                <Badge
                                                    variant="outline"
                                                    className="bg-red-500/10 text-red-500 border-red-500/20"
                                                >
                                                    <X className="h-3 w-3 mr-1" />{' '}
                                                    Not Connected
                                                </Badge>
                                            )}
                                        </div>

                                        {profile.stripeAccountId && (
                                            <div className="pt-2">
                                                <p className="text-sm text-gray-500 mb-1">
                                                    Account ID
                                                </p>
                                                <p className="font-mono text-xs bg-gray-100 p-2 rounded-md overflow-x-auto">
                                                    {profile.stripeAccountId}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        <div className="md:col-span-2">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Stripe Integration</CardTitle>
                                    <CardDescription>
                                        {profile.stripeAccountId
                                            ? 'Manage your existing Stripe connection'
                                            : 'Connect your account with Stripe to receive payments'}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {renderStripeUI()}
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default ProfilePage;
