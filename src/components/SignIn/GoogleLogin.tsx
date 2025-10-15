import { GoogleLogin } from '@react-oauth/google';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { handleErrorApi } from '@/lib/utils';

export default function GoogleLoginButton() {
    const { toast } = useToast();
    const { actions } = useAuth();
    const handleSuccess = async (credentialResponse: {
        credential?: string;
    }) => {
        const googleToken = credentialResponse.credential;
        if (!googleToken) {
            toast({
                title: 'Error',
                description: 'Failed to login with Google',
                variant: 'destructive',
            });
            return;
        }

        console.log('Google ID Token:', googleToken);

        try {
            const response = await actions.googleAuth.async(googleToken);
            toast({
                title: 'Success',
                description:
                    response.message ||
                    'You have successfully logged in with Google',
            });
        } catch (err) {
            handleErrorApi(err);
        }
    };

    const handleError = () => {
        console.error('Google Login Failed');
    };

    return (
        <div>
            <GoogleLogin
                onSuccess={handleSuccess}
                onError={handleError}
                // useOneTap // Tùy chọn: Đăng nhập nhanh bằng One Tap
            />
        </div>
    );
}
