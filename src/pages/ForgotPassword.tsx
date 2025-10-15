import AuthForm from '@/components/customs/auth-form';
import ForgotPasswordForm from '@/components/forget-password/ForgetPasswordForm';

const ForgetPassword = () => {
    return (
        <AuthForm title="Reset Password">
            <ForgotPasswordForm />
        </AuthForm>
    );
};
export default ForgetPassword;
