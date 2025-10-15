import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useToast } from '@/hooks/use-toast';
import { persistor, RootState } from '@/store/store';
import { useSelector, useDispatch } from 'react-redux';

import {
    clearVerificationData,
    setVerificationData,
} from '@/store/verificationSlice';
import { handleErrorApi } from '@/lib/utils';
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
import { VerifyEmailBody, VerifyEmailFormData } from '@/validation/authSchema';
import { useAuth } from '@/hooks/use-auth';

const CODE_EXPIRATION_TIME = 600;

const VerifyEmailForm = () => {
    const { toast } = useToast();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const [countdown, setCountdown] = useState(0);

    const { verificationEmail, verificationCodeTime } = useSelector(
        (state: RootState) => state.verification
    );
    const { actions } = useAuth();
    const { verifyEmail, resendEmail } = actions;
    const form = useForm<VerifyEmailFormData>({
        resolver: zodResolver(VerifyEmailBody),
        defaultValues: {
            code: '',
            email: verificationEmail,
        },
    });

    const calculateRemainingTime = useCallback(() => {
        if (!verificationCodeTime) return 0;
        const elapsedSeconds = Math.floor(
            (Date.now() - verificationCodeTime) / 1000
        );
        return Math.max(0, CODE_EXPIRATION_TIME - elapsedSeconds);
    }, [verificationCodeTime]);

    useEffect(() => {
        if (!verificationEmail || !verificationCodeTime) {
            toast({
                title: 'Email not found',
                description: 'Please sign up first',
                variant: 'destructive',
            });
            navigate('/signup');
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
        verificationCodeTime,
        calculateRemainingTime,
        navigate,
        toast,
        verificationEmail,
    ]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleVerify = async (data: VerifyEmailFormData) => {
        console.log('data', data);

        try {
            const response = await verifyEmail.async({
                code: data.code,
                email: verificationEmail!,
            });
            dispatch(clearVerificationData());
            if (persistor) await persistor.flush();
            toast({
                title: 'Verified',
                description: response.message || 'You can sign in now',
            });
            navigate('/signin');
        } catch (error) {
            handleErrorApi(error);
            form.resetField('code');
        }
    };

    const handleResendCode = async () => {
        try {
            const response = await resendEmail.async(verificationEmail!);
            dispatch(
                setVerificationData({
                    email: verificationEmail!,
                    codeTime: Date.now(),
                })
            );
            if (persistor) await persistor.flush();
            setCountdown(CODE_EXPIRATION_TIME);
            toast({
                title: 'Code Sent',
                description: response.message || 'Check your email',
            });
            form.resetField('code');
        } catch (error) {
            handleErrorApi(error);
        }
    };

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(handleVerify)}
                className="space-y-5"
            >
                <div className="text-center mb-4">
                    <p className="text-gray-600">
                        Code sent to{' '}
                        <span className="font-medium">{verificationEmail}</span>
                    </p>
                </div>
                <FormField
                    control={form.control}
                    name="code"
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
                                    disabled={verifyEmail.isLoading}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="text-center text-sm text-gray-600">
                    {countdown > 0 ? (
                        <p>Expires in: {formatTime(countdown)}</p>
                    ) : (
                        <p className="text-red-500">Expired, resend?</p>
                    )}
                </div>
                <Button
                    type="submit"
                    className="w-full bg-black hover:bg-gray-800 text-white py-2.5"
                    disabled={
                        form.watch('code')?.length !== 6 ||
                        countdown <= 0 ||
                        verifyEmail.isLoading
                    }
                >
                    {verifyEmail.isLoading ? 'Verifying...' : 'Verify Email'}
                </Button>
                <div className="flex justify-between w-full text-sm pt-2">
                    <Button
                        variant="link"
                        onClick={() => navigate('/signup')}
                        disabled={
                            verifyEmail.isLoading || resendEmail.isLoading
                        }
                        className="text-gray-500 hover:text-gray-800 px-0"
                    >
                        Back
                    </Button>

                    <Button
                        variant="link"
                        onClick={handleResendCode}
                        disabled={resendEmail.isLoading}
                        className="text-gray-500 hover:text-gray-800 px-0"
                        type="button"
                    >
                        {resendEmail.isLoading ? 'Sending...' : 'Resend Code'}
                    </Button>
                </div>
            </form>
        </Form>
    );
};

export default VerifyEmailForm;
