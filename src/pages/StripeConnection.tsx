// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardFooter,
//     CardHeader,
//     CardTitle,
// } from '@/components/ui/card';
// import { Alert, AlertDescription } from '@/components/ui/alert';
// import {
//     ExternalLink,
//     CreditCard,
//     CheckCircle,
//     AlertCircle,
//     Loader2,
// } from 'lucide-react';
// import { handleErrorApi } from '@/lib/utils';
// import { store } from '@/store/store';

// interface StripeConnectSectionProps {
//     isConnected: boolean;
//     onboardingCompleted?: () => void;
// }

// export default function StripeConnectSection({
//     isConnected = false,
// }: // onboardingCompleted,
// StripeConnectSectionProps) {
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<string | null>(null);

//     const handleConnectStripe = async () => {
//         console.log('click');

//         setLoading(true);
//         setError(null);
//         const token = store.getState().auth.token;

//         try {
//             const response = await fetch(
//                 'https://apihub-official.duckdns.org/api/stripe/onboarding',
//                 {
//                     method: 'GET',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         Authorization: `Bearer ${token}`,
//                     },
//                 }
//             );
//             console.log('response', response);

//             const data = await response.json();
//             console.log('data', data);

//             if (!response.ok) {
//                 throw new Error(
//                     data.message || 'Failed to get Stripe onboarding link'
//                 );
//             }

//             if (data.success && data.data) {
//                 // Open the Stripe onboarding URL in a new tab
//                 window.open(data.data, '_blank');
//             } else {
//                 throw new Error('Invalid response from server');
//             }
//         } catch (err) {
//             setError(
//                 err instanceof Error ? err.message : 'An unknown error occurred'
//             );
//             handleErrorApi(err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <Card>
//             <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                     <CreditCard className="h-5 w-5 text-primary" />
//                     Payment Integration
//                 </CardTitle>
//                 <CardDescription>
//                     Connect your Stripe account to receive payments directly to
//                     your bank account
//                 </CardDescription>
//             </CardHeader>
//             <CardContent>
//                 {isConnected ? (
//                     <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-md">
//                         <CheckCircle className="h-5 w-5" />
//                         <p>
//                             Your Stripe account is connected and ready to
//                             receive payments
//                         </p>
//                     </div>
//                 ) : (
//                     <div className="space-y-4">
//                         <p className="text-sm text-gray-600">
//                             By connecting your Stripe account, you'll be able
//                             to:
//                         </p>
//                         <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
//                             <li>
//                                 Receive payments directly to your bank account
//                             </li>
//                             <li>View transaction history and manage payouts</li>
//                             <li>
//                                 Set up automatic transfers and payment schedules
//                             </li>
//                         </ul>

//                         {error && (
//                             <Alert variant="destructive">
//                                 <AlertCircle className="h-4 w-4" />
//                                 <AlertDescription>{error}</AlertDescription>
//                             </Alert>
//                         )}
//                     </div>
//                 )}
//             </CardContent>
//             <CardFooter>
//                 {isConnected ? (
//                     <Button variant="outline" className="w-full sm:w-auto">
//                         Manage Stripe Account{' '}
//                         <ExternalLink className="ml-2 h-4 w-4" />
//                     </Button>
//                 ) : (
//                     <Button
//                         onClick={handleConnectStripe}
//                         disabled={loading}
//                         className="w-full sm:w-auto"
//                     >
//                         {loading ? (
//                             <>
//                                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                 Connecting...
//                             </>
//                         ) : (
//                             <>
//                                 Connect with Stripe{' '}
//                                 <ExternalLink className="ml-2 h-4 w-4" />
//                             </>
//                         )}
//                     </Button>
//                 )}
//             </CardFooter>
//         </Card>
//     );
// }
// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';
// import { Alert, AlertDescription } from '@/components/ui/alert';
// import { ExternalLink, Loader2, AlertCircle } from 'lucide-react';
// import { handleErrorApi } from '@/lib/utils';
// import { apiConfig } from '@/services/apiConfig';

// export default function StripeConnectSection() {
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState<string | null>(null);

//     const handleConnectStripe = async () => {
//         setLoading(true);
//         setError(null);

//         try {
//             const response = await apiConfig.connectStripe();

//             if (!response.payload.success) {
//                 throw new Error(
//                     response.payload.message ||
//                         'Failed to get Stripe onboarding link'
//                 );
//             }

//             if (response.payload.success) {
//                 const data = response.payload;
//                 window.open(data.data, '_blank');
//             } else {
//                 throw new Error('Invalid response from server');
//             }
//         } catch (err) {
//             setError(
//                 err instanceof Error ? err.message : 'An unknown error occurred'
//             );
//             handleErrorApi(err);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <Card>
//             <CardContent className="p-6">
//                 <div className="space-y-4">
//                     <p className="text-sm text-gray-600">
//                         Connect your Stripe account to enable payment
//                         processing. You'll be redirected to Stripe to provide
//                         your payment details.
//                     </p>
//                     {error && (
//                         <Alert variant="destructive">
//                             <AlertCircle className="h-4 w-4" />
//                             <AlertDescription>{error}</AlertDescription>
//                         </Alert>
//                     )}
//                     <Button
//                         onClick={handleConnectStripe}
//                         disabled={loading}
//                         className="w-full sm:w-auto"
//                     >
//                         {loading ? (
//                             <>
//                                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                 Connecting...
//                             </>
//                         ) : (
//                             <>
//                                 Connect with Stripe{' '}
//                                 <ExternalLink className="ml-2 h-4 w-4" />
//                             </>
//                         )}
//                     </Button>
//                 </div>
//             </CardContent>
//         </Card>
//     );
// }
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  AlertCircle,
  CheckCircle,
  CreditCard,
  ExternalLink,
  Loader2,
  RefreshCw,
  Shield,
  DollarSign,
  Globe,
} from "lucide-react";
import { handleErrorApi } from "@/lib/utils";
import { apiConfig } from "@/services/apiConfig";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface StripeConnectSectionProps {
  profile: {
    stripeAccountId: string | null;
    userId: string;
  };
  onSuccess?: () => void;
}

export default function StripeConnectSection({
  profile,
  onSuccess,
}: StripeConnectSectionProps) {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isConnected = !!profile.stripeAccountId;

  const handleConnectStripe = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiConfig.connectStripe();

      if (!response.payload.success) {
        throw new Error(
          response.payload.message || "Failed to get Stripe onboarding link"
        );
      }

      if (response.payload.success) {
        const data = response.payload;
        window.open(data.data, "_blank");

        // Show a message to the user about the new tab
        alert(
          "Stripe onboarding page opened in a new tab. Please complete the process there and return to this page."
        );
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unknown error occurred"
      );
      handleErrorApi(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshStatus = async () => {
    setRefreshing(true);
    try {
      // Call your API to refresh the user profile
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to refresh status");
    } finally {
      setRefreshing(false);
    }
  };

  const handleManageStripeAccount = () => {
    window.open("https://dashboard.stripe.com/dashboard", "_blank");
  };

  return (
    <Card className="overflow-hidden border-0 shadow-md">
      <div
        className={`h-2 w-full ${isConnected ? "bg-green-500" : "bg-blue-500"}`}
      />
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-xl">
          <CreditCard
            className={`h-5 w-5 ${
              isConnected ? "text-green-500" : "text-blue-500"
            }`}
          />
          {isConnected ? "Stripe Connected" : "Connect with Stripe"}
        </CardTitle>
        <CardDescription>
          {isConnected
            ? "Your account is connected to Stripe for receiving payments"
            : "Connect your account with Stripe to receive payments from customers"}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        {isConnected ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="bg-green-50 border border-green-100 rounded-lg p-5 flex items-start gap-4">
              <div className="bg-green-100 rounded-full p-2 mt-1 flex-shrink-0">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-lg text-green-800 mb-2">
                  Your Stripe account is connected
                </h3>
                <p className="text-green-700 mb-4">
                  You can now receive payments directly to your bank account.
                  Payments will be processed through Stripe and automatically
                  transferred based on your payout schedule.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge
                    variant="outline"
                    className="bg-green-50 text-green-700 border-green-200"
                  >
                    Account ID: {profile.stripeAccountId?.substring(0, 8)}
                    ...
                  </Badge>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="outline"
                    className="bg-white"
                    onClick={handleManageStripeAccount}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Manage Stripe Account
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleRefreshStatus}
                    disabled={refreshing}
                  >
                    {refreshing ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <RefreshCw className="h-4 w-4 mr-2" />
                    )}
                    Refresh Status
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <Card className="bg-gray-50 border-gray-100">
                <CardContent className="p-4">
                  <DollarSign className="h-5 w-5 text-gray-600 mb-2" />
                  <h4 className="font-medium mb-1">Receive Payments</h4>
                  <p className="text-sm text-gray-600">
                    Accept payments from customers worldwide
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gray-50 border-gray-100">
                <CardContent className="p-4">
                  <Shield className="h-5 w-5 text-gray-600 mb-2" />
                  <h4 className="font-medium mb-1">Secure Transactions</h4>
                  <p className="text-sm text-gray-600">
                    PCI compliant payment processing
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-gray-50 border-gray-100">
                <CardContent className="p-4">
                  <Globe className="h-5 w-5 text-gray-600 mb-2" />
                  <h4 className="font-medium mb-1">Global Support</h4>
                  <p className="text-sm text-gray-600">
                    Support for 135+ currencies
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-5">
              <h3 className="font-medium text-lg text-blue-800 mb-2">
                Connect with Stripe
              </h3>
              <p className="text-blue-700 mb-4">
                Set up your Stripe account to start accepting payments from
                customers. This process will redirect you to Stripe's website to
                complete the onboarding.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-white p-4 rounded-lg border border-blue-100">
                  <Globe className="h-5 w-5 text-blue-500 mb-2" />
                  <h4 className="font-medium mb-1">Accept Global Payments</h4>
                  <p className="text-sm text-gray-600">
                    Accept payments from customers worldwide in multiple
                    currencies
                  </p>
                </div>

                <div className="bg-white p-4 rounded-lg border border-blue-100">
                  <CreditCard className="h-5 w-5 text-blue-500 mb-2" />
                  <h4 className="font-medium mb-1">Multiple Payment Methods</h4>
                  <p className="text-sm text-gray-600">
                    Credit cards, bank transfers, and digital wallets
                  </p>
                </div>
              </div>

              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button
                onClick={handleConnectStripe}
                disabled={loading}
                className="bg-[#635BFF] hover:bg-[#635BFF]/90 text-white"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Connect with Stripe
                  </>
                )}
              </Button>
            </div>

            <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-amber-800 mb-1">
                  Complete your profile first
                </h4>
                <p className="text-sm text-amber-700">
                  Make sure your profile information is complete, including your
                  full address, before connecting with Stripe.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
