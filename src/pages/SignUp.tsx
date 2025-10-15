import AuthForm from '@/components/customs/auth-form';
import GoogleLoginButton from '@/components/SignIn/GoogleLogin';
import RegisterForm from '@/components/SignUp/RegisterForm';

const SignUp = () => {
    return (
        <AuthForm title="Create Account">
            <div className="flex justify-center mb-4">
                <GoogleLoginButton />
            </div>
            <div className="text-center mb-4 text-gray-500">or</div>
            <RegisterForm />
        </AuthForm>
    );
};

export default SignUp;
