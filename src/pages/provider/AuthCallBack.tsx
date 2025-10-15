// import { useEffect, useState } from 'react';
// import { Github, CheckCircle, XCircle } from 'lucide-react';
// import { useNavigate, useSearchParams } from 'react-router-dom';

// const CLIENT_ID = 'Ov23liR6veL08ftveZ6v';
// const REDIRECT_URI = 'http://localhost:5173/github-auth/callback';
// const SECRET = 'cacbbc2f4a1f56e111274c672f0c7bfefac0a6fe';

// const AuthCallback = () => {
//     const navigate = useNavigate();
//     const [searchParams] = useSearchParams();
//     const [authState, setAuthState] = useState({
//         loading: false,
//         error: null as string | null,
//         token: localStorage.getItem('github_token') || null,
//         status: '',
//     });
//     const exchangeCodeWithApi = async (code: string) => {
//         try {
//             setAuthState((prev) => ({ ...prev, loading: true }));

//             const response = await fetch(
//                 `https://apihub-official.duckdns.org/api/github/exchange-code?code=${code}&secret=${SECRET}&clientId=${CLIENT_ID}&redirectUri=${REDIRECT_URI}`,
//                 { method: 'POST' }
//             );

//             if (!response.ok) {
//                 throw new Error(`HTTP error! Status: ${response.status}`);
//             }

//             const text = await response.text();
//             const params = new URLSearchParams(text);
//             const accessToken = params.get('access_token');

//             if (accessToken) {
//                 localStorage.setItem('github_token', accessToken);
//                 setAuthState((prev) => ({
//                     ...prev,
//                     status: 'success',
//                     token: accessToken,
//                 }));
//                 setTimeout(() => navigate('/provider/new'), 1500);
//             } else {
//                 throw new Error('No access token received');
//             }
//         } catch (error) {
//             setAuthState((prev) => ({
//                 ...prev,
//                 status: 'error',
//                 error:
//                     error instanceof Error
//                         ? error.message
//                         : 'An unknown error occurred',
//             }));
//         } finally {
//             setAuthState((prev) => ({ ...prev, loading: false }));
//         }
//     };

//     useEffect(() => {
//         const code = searchParams.get('code');
//         if (code && !authState.token) {
//             exchangeCodeWithApi(code);
//         } else if (!code) {
//             setAuthState((prev) => ({
//                 ...prev,
//                 status: 'error',
//                 error: 'Missing authorization code',
//             }));
//         }
//     }, [searchParams, authState.token]);

//     return (
//         <div className="flex flex-col bg-black justify-center text-white items-center min-h-screen">
//             <div className="p-8 text-center w-full max-w-md space-y-8">
//                 <div className="flex justify-center">
//                     <Github className="h-16 w-16" />
//                 </div>

//                 {authState.loading && (
//                     <>
//                         <h1 className="text-2xl font-semibold mt-6">
//                             Authenticating with GitHub
//                         </h1>
//                         <p className="text-white/60 mt-2">
//                             Please wait while we complete the authentication
//                             process...
//                         </p>
//                         <div className="flex justify-center mt-8">
//                             <div className="border-r-2 border-t-2 border-white h-8 rounded-full w-8 animate-spin"></div>
//                         </div>
//                     </>
//                 )}

//                 {authState.status === 'success' && (
//                     <>
//                         <div className="flex justify-center mt-6">
//                             <CheckCircle className="h-16 text-white w-16" />
//                         </div>
//                         <h1 className="text-2xl font-semibold mt-4">
//                             Authentication Successful
//                         </h1>
//                         <p className="text-white/60 mt-2">
//                             You have successfully authenticated with GitHub.
//                         </p>
//                         <p className="text-white/60 mt-1">
//                             Redirecting you to the dashboard...
//                         </p>
//                     </>
//                 )}

//                 {authState.status === 'error' && (
//                     <>
//                         <div className="flex justify-center mt-6">
//                             <XCircle className="h-16 text-white w-16" />
//                         </div>
//                         <h1 className="text-2xl font-semibold mt-4">
//                             Authentication Failed
//                         </h1>
//                         <p className="text-white/60 mt-2">{authState.error}</p>
//                         <div className="mt-8">
//                             <button
//                                 onClick={() => navigate('/provider/new')}
//                                 className="bg-white rounded-md text-black hover:bg-white/90 px-4 py-2 transition-colors"
//                             >
//                                 Return to Home
//                             </button>
//                         </div>
//                     </>
//                 )}

//                 <div className="border-t border-white/10 mt-8 pt-6">
//                     <p className="text-sm text-white/40">
//                         This application will request access to view your
//                         repositories and basic account information.
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default AuthCallback;

import { useEffect } from 'react';
import { Github, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useGitHubRepos } from '@/hooks/use-github-repos';
import { handleErrorApi } from '@/lib/utils';

const AuthCallback = () => {
    const navigate = useNavigate();
    const { actions } = useGitHubRepos();
    const { authCallback } = actions;

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');
        const state = urlParams.get('state');

        if (
            code &&
            state &&
            !authCallback.isLoading &&
            !authCallback.isSuccess &&
            !authCallback.error
        ) {
            console.log(
                'Calling authCallback with code:',
                code,
                'state:',
                state
            );
            authCallback.sync({ code, state });
        } else if (!code || !state) {
            handleErrorApi(new Error('Missing code or state in URL'));
        }
    }, [authCallback]);

    useEffect(() => {
        if (authCallback.isSuccess) {
            console.log('Authentication successful, redirecting...');
            setTimeout(() => navigate('/provider/new'), 1500);
        }
    }, [authCallback.isSuccess, navigate]);

    return (
        <div className="flex flex-col bg-black justify-center text-white items-center min-h-screen">
            <div className="p-8 text-center w-full max-w-md space-y-8">
                <div className="flex justify-center">
                    <Github className="h-16 w-16" />
                </div>

                {authCallback.isLoading && (
                    <>
                        <h1 className="text-2xl font-semibold mt-6">
                            Authenticating with GitHub
                        </h1>
                        <p className="text-white/60 mt-2">
                            Please wait while we complete the authentication
                            process...
                        </p>
                        <div className="flex justify-center mt-8">
                            <div className="border-r-2 border-t-2 border-white h-8 rounded-full w-8 animate-spin"></div>
                        </div>
                    </>
                )}

                {authCallback.isSuccess && (
                    <>
                        <div className="flex justify-center mt-6">
                            <CheckCircle className="h-16 text-white w-16" />
                        </div>
                        <h1 className="text-2xl font-semibold mt-4">
                            Authentication Successful
                        </h1>
                        <p className="text-white/60 mt-2">
                            You have successfully authenticated with GitHub.
                        </p>
                        <p className="text-white/60 mt-1">
                            Redirecting you to the dashboard...
                        </p>
                    </>
                )}

                {authCallback.error && (
                    <>
                        <div className="flex justify-center mt-6">
                            <XCircle className="h-16 text-white w-16" />
                        </div>
                        <h1 className="text-2xl font-semibold mt-4">
                            Authentication Failed
                        </h1>
                        <p className="text-white/60 mt-2">
                            {authCallback.error.message}
                        </p>
                        <div className="mt-8">
                            <button
                                onClick={() => navigate('/provider/new')}
                                className="bg-white rounded-md text-black hover:bg-white/90 px-4 py-2 transition-colors"
                            >
                                Return to Home
                            </button>
                        </div>
                    </>
                )}

                <div className="border-t border-white/10 mt-8 pt-6">
                    <p className="text-sm text-white/40">
                        This application will request access to view your
                        repositories and basic account information.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthCallback;
