import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { LoginBody, LoginFormData } from '@/validation/authSchema';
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

import { useDispatch } from 'react-redux';
import { setVerificationData } from '@/store/verificationSlice';
import { persistor } from '@/store/store';
import { useAuth } from '@/hooks/use-auth';
import GoogleLoginButton from './GoogleLogin';

const SignInForm = () => {
    const { toast } = useToast();
    const { actions } = useAuth();
    const { login, resendEmail } = actions;
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const form = useForm<LoginFormData>({
        resolver: zodResolver(LoginBody),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const handleSubmit = async (data: LoginFormData) => {
        try {
            const result = await login.async(data);

            toast({
                title: 'Login Successful',
                duration: 2000,
                description:
                    result.message || 'You have successfully logged in!',
                variant: 'default',
            });
        } catch (err) {
            if (
                (
                    err as { payload?: { message?: string } }
                )?.payload?.message?.includes('Email is not verified')
            ) {
                toast({
                    title: 'Email Not Verified',
                    duration: 5000,
                    description: 'Please verify your email address to continue',
                    variant: 'destructive',
                    action: (
                        <Button
                            variant="secondary"
                            className="text-gray-600 hover:bg-gray-100"
                            disabled={resendEmail.isLoading}
                            onClick={async () => {
                                try {
                                    const response = await resendEmail.async(
                                        form.getValues('email')
                                    );

                                    dispatch(
                                        setVerificationData({
                                            email: form.getValues('email'),
                                            codeTime: Date.now(),
                                        })
                                    );

                                    if (persistor) await persistor.flush();

                                    navigate('/verify-email');

                                    toast({
                                        title: 'Verification Code',
                                        description:
                                            response.message ||
                                            'Please check your email for the new code',
                                    });
                                } catch (resendError) {
                                    handleErrorApi(resendError);
                                }
                            }}
                        >
                            {resendEmail.isLoading
                                ? 'Sending...'
                                : 'Send Verification Code'}
                        </Button>
                    ),
                });
            } else {
                console.log('error1');

                handleErrorApi(err);
            }
        }
    };

    return (
        <Form {...form}>
            <div className="flex justify-center mb-4">
                <GoogleLoginButton />
            </div>
            <div className="text-center mb-4 text-gray-500">or</div>
            <form
                onSubmit={form.handleSubmit(handleSubmit)}
                className="space-y-5"
            >
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </FormLabel>
                            <FormControl>
                                <Input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
                                    {...field}
                                    disabled={login.isLoading}
                                />
                            </FormControl>
                            <FormMessage className="text-red-500 text-xs mt-1" />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </FormLabel>
                            <FormControl>
                                <Input
                                    type="password"
                                    placeholder="Enter your password"
                                    className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
                                    {...field}
                                    disabled={login.isLoading}
                                />
                            </FormControl>
                            <FormMessage className="text-red-500 text-xs mt-1" />
                        </FormItem>
                    )}
                />

                <div className="text-right -mt-2">
                    <Button
                        variant="link"
                        type="button"
                        className="text-gray-600 hover:text-gray-800 px-0 text-sm font-normal"
                        onClick={() => navigate('/forgot-password')}
                        disabled={login.isLoading}
                    >
                        Forgot Password?
                    </Button>
                </div>

                <Button
                    type="submit"
                    className="w-full bg-black hover:bg-gray-800 text-white font-medium py-2.5 rounded-md"
                    disabled={login.isLoading}
                >
                    {login.isLoading ? 'Signing In...' : 'Sign In'}
                </Button>

                <div className="text-center pt-4 border-t border-gray-100">
                    <span className="text-gray-600 text-sm">
                        Don't have an account?{' '}
                    </span>
                    <Link
                        to="/signup"
                        className="text-gray-600 hover:text-gray-800 underline text-sm"
                    >
                        Create Account
                    </Link>
                </div>
            </form>
        </Form>
    );
};

export default SignInForm;
