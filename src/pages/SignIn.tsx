import AuthForm from '@/components/customs/auth-form';
import SignInForm from '@/components/SignIn/SignInForm';

const SignIn = () => {
    return (
        <AuthForm title="Sign In">
            <SignInForm />
        </AuthForm>
    );
};

export default SignIn;
