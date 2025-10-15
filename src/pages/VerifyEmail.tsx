import AuthForm from '@/components/customs/auth-form';
import VerifyEmailForm from '@/components/verify-email/VerifyEmailForm';

const VerifyEmailPage = () => {
    return (
        <AuthForm title="Verify Email">
            <VerifyEmailForm />
        </AuthForm>
    );
};

export default VerifyEmailPage;
