// import { useState, useEffect, useRef, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useToast } from "@/hooks/use-toast";
// import { persistor, RootState } from "@/store/store";
// import { useSelector, useDispatch } from "react-redux";
// import {
//   setForgotPasswordData,
//   clearForgotPasswordData,
// } from "@/store/verificationSlice";

// import {
//   ResetPasswordBody,
//   ResetPasswordFormData,
// } from "@/validation/authSchema";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { handleErrorApi } from "@/lib/utils";
// import { useAuth } from "@/hooks/use-auth";

// const CODE_EXPIRATION_TIME = 600;

// const ResetPasswordForm = () => {
//   const { toast } = useToast();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const intervalRef = useRef<NodeJS.Timeout | null>(null);
//   const { actions } = useAuth();
//   const { resetPassword, forgotPassword } = actions;
//   const { resetPasswordUserId, resetPasswordEmail, resetPasswordCodeTime } =
//     useSelector((state: RootState) => state.verification);

//   const [countdown, setCountdown] = useState(0);

//   const form = useForm<ResetPasswordFormData>({
//     resolver: zodResolver(ResetPasswordBody),
//     defaultValues: {
//       recoveryCode: "",
//       newPassword: "",
//       confirmPassword: "",
//     },
//   });

//   const calculateRemainingTime = useCallback(() => {
//     if (!resetPasswordCodeTime) return 0;
//     const elapsedSeconds = Math.floor(
//       (Date.now() - resetPasswordCodeTime) / 1000
//     );
//     return Math.max(0, CODE_EXPIRATION_TIME - elapsedSeconds);
//   }, [resetPasswordCodeTime]);

//   useEffect(() => {
//     if (!resetPasswordUserId || !resetPasswordEmail) {
//       toast({
//         title: "Session Expired",
//         description: "Please restart the password reset process",
//         variant: "destructive",
//       });
//       navigate("/forgot-password");
//       return;
//     }

//     if (intervalRef.current) clearInterval(intervalRef.current);

//     const updateCountdown = () => {
//       const remaining = calculateRemainingTime();
//       setCountdown(remaining);
//       if (remaining <= 0 && intervalRef.current) {
//         clearInterval(intervalRef.current);
//       }
//     };

//     updateCountdown();
//     intervalRef.current = setInterval(updateCountdown, 1000);

//     return () => {
//       if (intervalRef.current) clearInterval(intervalRef.current);
//     };
//   }, [
//     resetPasswordCodeTime,
//     calculateRemainingTime,
//     navigate,
//     toast,
//     resetPasswordUserId,
//     resetPasswordEmail,
//   ]);

//   const formatTime = (seconds: number) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs.toString().padStart(2, "0")}`;
//   };

//   const handleResendCode = async () => {
//     if (!resetPasswordEmail) return;

//     try {
//       const response = await forgotPassword.async({
//         email: resetPasswordEmail,
//       });

//       dispatch(
//         setForgotPasswordData({
//           userId: resetPasswordUserId,
//           email: resetPasswordEmail,
//           codeTime: Date.now(),
//         })
//       );
//       if (persistor) await persistor.flush();

//       setCountdown(CODE_EXPIRATION_TIME);
//       toast({
//         title: "New Code Sent",
//         description: response.message,
//       });
//     } catch (error) {
//       handleErrorApi(error);
//     }
//   };

//   const onSubmit = async (data: ResetPasswordFormData) => {
//     if (!resetPasswordUserId) return;

//     try {
//       const payload = {
//         userId: resetPasswordUserId,
//         recoveryCode: data.recoveryCode,
//         newPassword: data.newPassword,
//       };

//       const response = await resetPassword.async(payload);

//       dispatch(clearForgotPasswordData());
//       if (persistor) await persistor.flush();

//       toast({
//         title: "Password Reset Successful",
//         description: response.message,
//       });
//       navigate("/signin");
//     } catch (error) {
//       handleErrorApi(error);
//     }
//   };

//   return (
//     <Form {...form}>
//       <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
//         <FormField
//           control={form.control}
//           name="recoveryCode"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Verification Code</FormLabel>
//               <FormControl>
//                 <Input
//                   placeholder="Enter 6-digit code"
//                   {...field}
//                   onChange={(e) =>
//                     field.onChange(
//                       e.target.value.replace(/\D/g, "").slice(0, 6)
//                     )
//                   }
//                   className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300 text-center"
//                   disabled={resetPassword.isLoading}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="newPassword"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>New Password</FormLabel>
//               <FormControl>
//                 <Input
//                   type="password"
//                   placeholder="Enter new password"
//                   className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
//                   {...field}
//                   disabled={resetPassword.isLoading}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <FormField
//           control={form.control}
//           name="confirmPassword"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Confirm Password</FormLabel>
//               <FormControl>
//                 <Input
//                   type="password"
//                   placeholder="Confirm new password"
//                   className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
//                   {...field}
//                   disabled={resetPassword.isLoading}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         <div className="text-center text-sm text-gray-600">
//           {countdown > 0 ? (
//             <p>Code expires in: {formatTime(countdown)}</p>
//           ) : (
//             <p className="text-red-500">Code has expired, resend?</p>
//           )}
//         </div>

//         <Button
//           type="submit"
//           className="w-full bg-black hover:bg-gray-800 text-white py-2.5"
//           disabled={
//             form.watch("recoveryCode")?.length !== 6 ||
//             countdown <= 0 ||
//             resetPassword.isLoading
//           }
//         >
//           {resetPassword.isLoading ? "Resetting..." : "Reset Password"}
//         </Button>
//         <div className="flex justify-between w-full text-sm pt-2">
//           <Button
//             variant="link"
//             onClick={() => navigate("/forgot-password")}
//             className="text-gray-500 hover:text-gray-800 px-0"
//           >
//             Back
//           </Button>

//           <Button
//             variant="link"
//             onClick={handleResendCode}
//             disabled={forgotPassword.isLoading}
//             className="text-gray-500 hover:text-gray-800 px-0"
//             type="button"
//           >
//             {forgotPassword.isLoading ? "Sending..." : "Resend Code"}
//           </Button>
//         </div>
//       </form>
//     </Form>
//   );
// };

// export default ResetPasswordForm;
import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useToast } from '@/hooks/use-toast';
import { persistor, RootState } from '@/store/store';
import { useSelector, useDispatch } from 'react-redux';
import {
    setForgotPasswordData,
    clearForgotPasswordData,
} from '@/store/verificationSlice';
import {
    ResetPasswordBody,
    ResetPasswordFormData,
} from '@/validation/authSchema';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { handleErrorApi } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';

const CODE_EXPIRATION_TIME = 600;

const ResetPasswordForm = () => {
    const { toast } = useToast();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const { actions } = useAuth();
    const { resetPassword, forgotPassword } = actions;
    const { resetPasswordUserId, resetPasswordEmail, resetPasswordCodeTime } =
        useSelector((state: RootState) => state.verification);

    const [countdown, setCountdown] = useState(0);

    const form = useForm<ResetPasswordFormData>({
        resolver: zodResolver(ResetPasswordBody),
        defaultValues: {
            email: resetPasswordEmail || '',
            recoveryCode: '',
            newPassword: '',
            confirmPassword: '',
        },
    });

    const calculateRemainingTime = useCallback(() => {
        if (!resetPasswordCodeTime) return 0;
        const elapsedSeconds = Math.floor(
            (Date.now() - resetPasswordCodeTime) / 1000
        );
        return Math.max(0, CODE_EXPIRATION_TIME - elapsedSeconds);
    }, [resetPasswordCodeTime]);

    useEffect(() => {
        if (!resetPasswordUserId || !resetPasswordEmail) {
            toast({
                title: 'Session Expired',
                description: 'Please restart the password reset process',
                variant: 'destructive',
            });
            navigate('/forgot-password');
            return;
        }

        if (intervalRef.current) clearInterval(intervalRef.current);

        const updateCountdown = () => {
            const remaining = calculateRemainingTime();
            setCountdown(remaining);
            if (remaining <= 0 && intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };

        updateCountdown();
        intervalRef.current = setInterval(updateCountdown, 1000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [
        resetPasswordCodeTime,
        calculateRemainingTime,
        navigate,
        toast,
        resetPasswordUserId,
        resetPasswordEmail,
    ]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleResendCode = async () => {
        if (!resetPasswordEmail) return;

        try {
            const response = await forgotPassword.async({
                email: resetPasswordEmail,
            });

            dispatch(
                setForgotPasswordData({
                    userId: resetPasswordUserId,
                    email: resetPasswordEmail,
                    codeTime: Date.now(),
                })
            );
            if (persistor) await persistor.flush();

            setCountdown(CODE_EXPIRATION_TIME);
            toast({
                title: 'New Code Sent',
                description: response.message,
            });
        } catch (error) {
            handleErrorApi(error);
        }
    };

    const onSubmit = async (data: ResetPasswordFormData) => {
        try {
            const payload = {
                email: data.email,
                recoveryCode: data.recoveryCode,
                newPassword: data.newPassword,
            };

            const response = await resetPassword.async(payload);

            dispatch(clearForgotPasswordData());
            if (persistor) await persistor.flush();

            toast({
                title: 'Password Reset Successful',
                description: response.message,
            });
            navigate('/signin');
        } catch (error) {
            handleErrorApi(error);
        }
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input
                                    type="email"
                                    placeholder="your.email@example.com"
                                    className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
                                    {...field}
                                    disabled={resetPassword.isLoading}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="recoveryCode"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Verification Code</FormLabel>
                            <FormControl>
                                <Input
                                    placeholder="Enter 6-digit code"
                                    {...field}
                                    onChange={(e) =>
                                        field.onChange(
                                            e.target.value
                                                .replace(/\D/g, '')
                                                .slice(0, 6)
                                        )
                                    }
                                    className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300 text-center"
                                    disabled={resetPassword.isLoading}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="newPassword"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>New Password</FormLabel>
                            <FormControl>
                                <Input
                                    type="password"
                                    placeholder="Enter new password"
                                    className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
                                    {...field}
                                    disabled={resetPassword.isLoading}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Confirm Password</FormLabel>
                            <FormControl>
                                <Input
                                    type="password"
                                    placeholder="Confirm new password"
                                    className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
                                    {...field}
                                    disabled={resetPassword.isLoading}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="text-center text-sm text-gray-600">
                    {countdown > 0 ? (
                        <p>Code expires in: {formatTime(countdown)}</p>
                    ) : (
                        <p className="text-red-500">
                            Code has expired, resend?
                        </p>
                    )}
                </div>

                <Button
                    type="submit"
                    className="w-full bg-black hover:bg-gray-800 text-white py-2.5"
                    disabled={
                        form.watch('recoveryCode')?.length !== 6 ||
                        !form.watch('email') ||
                        countdown <= 0 ||
                        resetPassword.isLoading
                    }
                >
                    {resetPassword.isLoading
                        ? 'Resetting...'
                        : 'Reset Password'}
                </Button>
                <div className="flex justify-between w-full text-sm pt-2">
                    <Button
                        variant="link"
                        onClick={() => navigate('/forgot-password')}
                        className="text-gray-500 hover:text-gray-800 px-0"
                    >
                        Back
                    </Button>

                    <Button
                        variant="link"
                        onClick={handleResendCode}
                        disabled={forgotPassword.isLoading}
                        className="text-gray-500 hover:text-gray-800 px-0"
                        type="button"
                    >
                        {forgotPassword.isLoading
                            ? 'Sending...'
                            : 'Resend Code'}
                    </Button>
                </div>
            </form>
        </Form>
    );
};

export default ResetPasswordForm;
