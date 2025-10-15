import { RegisterBody, RegisterFormData } from '@/validation/authSchema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import { Link, useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

import { handleErrorApi, log } from '@/lib/utils';

import { useDispatch } from 'react-redux';
import { setVerificationData } from '@/store/verificationSlice';
import { persistor } from '@/store/store';
import { useAuth } from '@/hooks/use-auth';

const RegisterForm = () => {
    const { toast } = useToast();
    const navigate = useNavigate();
    const { actions } = useAuth();
    const register = actions.register;
    const dispatch = useDispatch();
    const form = useForm<RegisterFormData>({
        resolver: zodResolver(RegisterBody),
        defaultValues: {
            username: '',
            fullName: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
    });

    const handleSubmit = async (data: RegisterFormData) => {
        try {
            const result = await register.async(data);
            log('result', result);
            toast({
                title: 'Registration Successful',
                duration: 2000,
                description:
                    result.message || 'You have successfully registered!',
                variant: 'default',
            });
            dispatch(
                setVerificationData({
                    email: data.email,
                    codeTime: Date.now(),
                })
            );
            if (persistor) await persistor.flush();
            navigate('/verify-email');

            form.reset();
        } catch (err) {
            handleErrorApi(err);
        }
    };

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(handleSubmit)}
                className="space-y-5"
            >
                <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="block text-sm font-medium text-gray-700 mb-2">
                                Username
                            </FormLabel>
                            <FormControl>
                                <Input
                                    type="text"
                                    placeholder="Enter your username"
                                    className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
                                    {...field}
                                    disabled={register.isLoading}
                                />
                            </FormControl>
                            <FormMessage className="text-red-500 text-xs mt-1" />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name
                            </FormLabel>
                            <FormControl>
                                <Input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
                                    {...field}
                                    disabled={register.isLoading}
                                />
                            </FormControl>
                            <FormMessage className="text-red-500 text-xs mt-1" />
                        </FormItem>
                    )}
                />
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
                                    disabled={register.isLoading}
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
                                    disabled={register.isLoading}
                                />
                            </FormControl>
                            <FormMessage className="text-red-500 text-xs mt-1" />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="block text-sm font-medium text-gray-700 mb-2">
                                Confirm Password
                            </FormLabel>
                            <FormControl>
                                <Input
                                    type="password"
                                    placeholder="Confirm your password"
                                    className="focus:ring-gray-400 focus:border-gray-400 block w-full sm:text-sm rounded-md border-gray-300"
                                    {...field}
                                    disabled={register.isLoading}
                                />
                            </FormControl>
                            <FormMessage className="text-red-500 text-xs mt-1" />
                        </FormItem>
                    )}
                />

                <Button
                    type="submit"
                    className="w-full bg-black hover:bg-gray-800 text-white font-medium py-2.5 rounded-md"
                    disabled={register.isLoading}
                >
                    {register.isLoading ? 'Signing Up...' : 'Sign Up'}
                </Button>

                <div className="text-center pt-4 border-t border-gray-100">
                    <span className="text-gray-600 text-sm">
                        Already have an account?{' '}
                    </span>
                    <Link
                        to="/signin"
                        className="text-gray-600 hover:text-gray-800 underline text-sm"
                    >
                        Sign In
                    </Link>
                </div>
            </form>
        </Form>
    );
};

export default RegisterForm;
