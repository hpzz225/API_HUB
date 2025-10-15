import AuthForm from '@/components/customs/auth-form';
import ResetPasswordForm from '@/components/reset-password/ResetPasswordForm';

const ResetPassword = () => {
    return (
        <AuthForm title="Reset Password">
            <ResetPasswordForm />
        </AuthForm>
    );
};

export default ResetPassword;
