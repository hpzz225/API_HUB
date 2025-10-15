// import { useState, useEffect } from 'react';

// import { handleErrorApi, logError } from '@/lib/utils';

// import { Button } from '@/components/ui/button';
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardHeader,
//     CardTitle,
// } from '@/components/ui/card';
// import { AlertCircle, Github, Loader2, RefreshCw } from 'lucide-react';

// import {
//     type RepositoryType,
//     SubmitApiBody,
//     type SubmitApiBodyType,
// } from '@/validation/repositorySchema';
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { useGitHubActions } from '@/hooks/use-github-actions';
// import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
// import { useNavigate } from 'react-router-dom';
// import { toast } from '@/hooks/use-toast';
// import { RepositoryDetail } from './RepositoryDetail';
// import RepositoryList from './RepositoryList';
// import { StepId } from '@/types';

// const CLIENT_ID = 'Ov23liR6veL08ftveZ6v';
// const REDIRECT_URI = 'http://localhost:5173/github-auth/callback';

// export default function NewApiServicePage() {
//     const [activeStep, setActiveStep] = useState<StepId>(StepId.Information);
//     const [authState, setAuthState] = useState({
//         loading: false,
//         error: null as string | null,
//         token: localStorage.getItem('github_token') || null,
//     });
//     const navigate = useNavigate();
//     const [repos, setRepos] = useState<RepositoryType[]>([]);
//     const [selectedRepo, setSelectedRepo] = useState<RepositoryType | null>(
//         null
//     );
//     const { fetchRepoFiles, submitApiService, saveDraft } = useGitHubActions();
//     const isAuthenticated = !!authState.token;
//     const form = useForm<SubmitApiBodyType>({
//         resolver: zodResolver(SubmitApiBody),
//         mode: 'all',
//         defaultValues: {
//             name: '',
//             logoUrl: '',
//             githubRepo: '',
//             branch: '',
//             description: '',
//             documentation: '',
//             dockerCompose: '',
//             categoryId: '',
//             tagIds: [],
//             environmentVariables: {},
//             convertedCompose: [],
//         },
//     });
//     useEffect(() => {
//         if (authState.token) {
//             fetchRepositories(authState.token);
//         }
//     }, [authState.token]);

//     const fetchRepositories = async (githubToken: string) => {
//         setAuthState((prev) => ({ ...prev, loading: true }));
//         try {
//             const response = await fetch(
//                 `https://apihub-official.duckdns.org/api/github/get-repo-local?accessToken=${githubToken}`
//             );

//             if (!response.ok)
//                 throw new Error(`Failed to fetch: ${response.status}`);
//             const payload = await response.json();
//             // console.log('payload', payload);

//             setRepos(payload);
//         } catch (err) {
//             logError(err);
//             setAuthState((prev) => ({
//                 ...prev,
//                 error: err instanceof Error ? err.message : 'Unknown error',
//             }));
//         } finally {
//             setAuthState((prev) => ({ ...prev, loading: false }));
//         }
//     };

//     const startAuth = () => {
//         window.location.href = `https://github.com/login/oauth/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(
//             REDIRECT_URI
//         )}&scope=repo`;
//     };
//     const handleDisconnect = () => {
//         localStorage.removeItem('github_token');
//         setAuthState((prev) => ({ ...prev, token: null }));
//         setRepos([]);
//         setSelectedRepo(null);
//     };

//     const handleSelectedRepo = (repo: RepositoryType) => {
//         setSelectedRepo(repo);
//         setActiveStep(StepId.Information);
//         form.reset({
//             name: repo.name,
//             githubRepo: repo.full_name,
//             branch: repo.default_branch,
//             logoUrl: '',
//             description: repo.description || '',
//             dockerCompose: '',
//             documentation: '',
//             convertedCompose: [],
//             categoryId: '',
//             tagIds: [],
//             environmentVariables: {},
//         });
//     };

//     const onSubmit = (data: SubmitApiBodyType) => {
//         console.log('onSubmit', data);
//         submitApiService.mutate(data, {
//             onSuccess: (data) => {
//                 toast({
//                     title: 'API Service submitted successfully',
//                     description:
//                         data.message ||
//                         'Your API service has been submitted for review.',
//                 });
//                 navigate('/provider/apis');
//             },
//             onError: (error) => {
//                 handleErrorApi(error);
//             },
//         });
//     };

//     const handleSaveDraft = () => {
//         const formData = form.getValues();
//         saveDraft.mutate(formData, {
//             onSuccess: (data) => {
//                 toast({
//                     title: 'API Service saved as draft successfully',
//                     description:
//                         data.message ||
//                         'Your API service has been saved as draft.',
//                 });
//             },
//             onError: (error) => {
//                 handleErrorApi(error);
//             },
//         });
//     };
//     return (
//         <div className="min-h-screen flex flex-col">
//             <div className="container mx-auto px-4 my-20 flex-1">
//                 <div className="flex flex-col space-y-6">
//                     <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//                         <div>
//                             <h1 className="text-3xl font-bold">
//                                 Create New API Service
//                             </h1>
//                             <p className="text-muted-foreground mt-1">
//                                 Add your API to the marketplace by connecting a
//                                 GitHub repository.
//                             </p>
//                         </div>
//                         {isAuthenticated && (
//                             <Button
//                                 variant="outline"
//                                 size="sm"
//                                 onClick={() =>
//                                     fetchRepositories(authState.token!)
//                                 }
//                                 disabled={authState.loading}
//                             >
//                                 {authState.loading ? (
//                                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                 ) : (
//                                     <RefreshCw className="mr-2 h-4 w-4" />
//                                 )}
//                                 Refresh Repositories
//                             </Button>
//                         )}
//                     </div>
//                     <div
//                         className="grid grid-cols-1 lg:grid-cols-3 gap-4"
//                         style={{ height: '600px' }}
//                     >
//                         <div className="lg:col-span-1 h-[600px]">
//                             {isAuthenticated ? (
//                                 <RepositoryList
//                                     authState={authState}
//                                     repos={repos}
//                                     selectedRepo={selectedRepo}
//                                     setSelectedRepo={handleSelectedRepo}
//                                     handleDisconnect={handleDisconnect}
//                                     fetchRepositories={() =>
//                                         fetchRepositories(authState.token!)
//                                     }
//                                 />
//                             ) : (
//                                 <Card className="h-full flex flex-col justify-between">
//                                     <div>
//                                         <CardHeader>
//                                             <CardTitle>
//                                                 Authenticate with GitHub
//                                             </CardTitle>
//                                             <CardDescription>
//                                                 Connect your GitHub account to
//                                                 view and select repositories.
//                                             </CardDescription>
//                                         </CardHeader>
//                                         <CardContent className="space-y-4">
//                                             <p className="text-sm text-muted-foreground">
//                                                 To create an API service, you
//                                                 need to connect your GitHub
//                                                 account. This allows us to
//                                                 access your repositories and set
//                                                 up the API service.
//                                             </p>
//                                             <Alert>
//                                                 <AlertCircle className="h-4 w-4" />
//                                                 <AlertTitle>
//                                                     Repository Access
//                                                 </AlertTitle>
//                                                 <AlertDescription>
//                                                     We only request read access
//                                                     to your repositories to help
//                                                     you set up your API service.
//                                                 </AlertDescription>
//                                             </Alert>
//                                             <Button
//                                                 className="w-full mt-4"
//                                                 onClick={startAuth}
//                                             >
//                                                 <Github className="mr-2 h-4 w-4" />
//                                                 Login with GitHub
//                                             </Button>
//                                         </CardContent>
//                                     </div>
//                                 </Card>
//                             )}
//                         </div>
//                         <div className="lg:col-span-2 h-[600px]">
//                             {isAuthenticated ? (
//                                 <RepositoryDetail
//                                     form={form}
//                                     activeStep={activeStep}
//                                     setActiveStep={setActiveStep}
//                                     selectedRepo={selectedRepo}
//                                     onSubmit={onSubmit}
//                                     isLoading={
//                                         submitApiService.isLoading ||
//                                         fetchRepoFiles.isLoading
//                                     }
//                                     isLoadingFiles={fetchRepoFiles.isLoading}
//                                     onSaveDraft={handleSaveDraft}
//                                     isSavingDraft={saveDraft.isLoading}
//                                 />
//                             ) : (
//                                 <Card className="h-full flex flex-col justify-center">
//                                     <CardContent className="flex flex-col items-center justify-center py-12">
//                                         <Github className="h-16 w-16 text-muted-foreground mb-6" />
//                                         <h3 className="text-xl font-medium mb-2">
//                                             Login Required
//                                         </h3>
//                                         <p className="text-muted-foreground text-center max-w-md">
//                                             Please log in with GitHub on the
//                                             left to submit your API service.
//                                         </p>
//                                     </CardContent>
//                                 </Card>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// // }
import { useState } from 'react';

import { handleErrorApi } from '@/lib/utils';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { AlertCircle, Github } from 'lucide-react';

import {
    RepositoryType,
    SubmitApiBody,
    SubmitApiBodyType,
} from '@/validation/repositorySchema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useGitHubActions } from '@/hooks/use-github-actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import { RepositoryDetail } from './RepositoryDetail';
import RepositoryList from './RepositoryList';
import { useGitHubRepos } from '@/hooks/use-github-repos';
import { useDispatch } from 'react-redux';
import { clearRepoState } from '@/store/reposSlice';
import { StepId } from '@/types';
export default function NewApiServicePage() {
    const [activeStep, setActiveStep] = useState<StepId>(StepId.Information);

    const navigate = useNavigate();

    const [selectedRepo, setSelectedRepo] = useState<RepositoryType | null>(
        null
    );
    const { fetchRepoFiles, submitApiService, saveDraft } = useGitHubActions();

    const form = useForm<SubmitApiBodyType>({
        resolver: zodResolver(SubmitApiBody),
        mode: 'all',
        defaultValues: {
            name: '',
            logoUrl: '',
            githubRepo: '',
            branch: '',
            description: '',
            documentation: '',
            dockerCompose: '',

            categoryId: '',
            tagIds: [],
            environmentVariables: {},
            convertedCompose: [],
        },
    });

    const { state, actions } = useGitHubRepos();
    const { repos } = state;
    const { authGithub } = actions;
    const isAuthenticated = repos !== null && repos !== undefined;
    const dispatch = useDispatch();
    const handleDisconnect = () => {
        dispatch(clearRepoState());

        setSelectedRepo(null);
    };

    const handleSelectedRepo = (repo: RepositoryType) => {
        setSelectedRepo(repo);
        setActiveStep(StepId.Information);
        form.reset({
            name: repo.name,
            githubRepo: repo.full_name,
            branch: repo.default_branch,
            logoUrl: '',
            description: repo.description || '',
            dockerCompose: '',
            documentation: '',
            convertedCompose: [],
            categoryId: '',
            tagIds: [],
            environmentVariables: {},
        });
    };

    const onSubmit = (data: SubmitApiBodyType) => {
        submitApiService.mutate(data, {
            onSuccess: (data) => {
                toast({
                    title: 'API Service submitted successfully',
                    description:
                        data.message ||
                        'Your API service has been submitted for review.',
                });
                navigate('/provider/apis');
            },
            onError: (error) => {
                handleErrorApi(error);
            },
        });
    };
    const handleSaveDraft = () => {
        const formData = form.getValues();
        saveDraft.mutate(formData, {
            onSuccess: (data) => {
                toast({
                    title: 'API Service saved as draft successfully',
                    description:
                        data.message ||
                        'Your API service has been saved as draft.',
                });
            },
            onError: (error) => {
                handleErrorApi(error);
            },
        });
    };
    return (
        <div className="min-h-screen flex flex-col">
            <div className="container mx-auto px-4 my-20 flex-1">
                <div className="flex flex-col space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <h1 className="text-3xl font-bold">
                                Create New API Service
                            </h1>
                            <p className="text-muted-foreground mt-1">
                                Add your API to the marketplace by connecting a
                                GitHub repository.
                            </p>
                        </div>
                    </div>
                    <div
                        className="grid grid-cols-1 lg:grid-cols-3 gap-4"
                        style={{ height: '600px' }}
                    >
                        <div
                            className="lg:col-span-1"
                            style={{ height: '600px' }}
                        >
                            {isAuthenticated ? (
                                <RepositoryList
                                    selectedRepo={selectedRepo}
                                    setSelectedRepo={handleSelectedRepo}
                                    handleDisconnect={handleDisconnect}
                                />
                            ) : (
                                <Card className="h-[400px] flex flex-col justify-between">
                                    <div>
                                        <CardHeader>
                                            <CardTitle>
                                                Authenticate with GitHub
                                            </CardTitle>
                                            <CardDescription>
                                                Connect your GitHub account to
                                                view and select repositories.
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <p className="text-sm text-muted-foreground">
                                                To create an API service, you
                                                need to connect your GitHub
                                                account. This allows us to
                                                access your repositories and set
                                                up the API service.
                                            </p>
                                            <Alert>
                                                <AlertCircle className="h-4 w-4" />
                                                <AlertTitle>
                                                    Repository Access
                                                </AlertTitle>
                                                <AlertDescription>
                                                    We only request read access
                                                    to your repositories to help
                                                    you set up your API service.
                                                </AlertDescription>
                                            </Alert>
                                            <Button
                                                className="w-full mt-4"
                                                onClick={() =>
                                                    authGithub.sync()
                                                }
                                            >
                                                <Github className="mr-2 h-4 w-4" />
                                                Login with GitHub
                                            </Button>
                                        </CardContent>
                                    </div>
                                </Card>
                            )}
                        </div>
                        <div
                            className="lg:col-span-2"
                            style={{ height: '600px' }}
                        >
                            {isAuthenticated ? (
                                <RepositoryDetail
                                    form={form}
                                    activeStep={activeStep}
                                    setActiveStep={setActiveStep}
                                    selectedRepo={selectedRepo}
                                    onSubmit={onSubmit}
                                    isLoading={
                                        submitApiService.isLoading ||
                                        fetchRepoFiles.isLoading
                                    }
                                    isLoadingFiles={fetchRepoFiles.isLoading}
                                    onSaveDraft={handleSaveDraft}
                                    isSavingDraft={saveDraft.isLoading}
                                />
                            ) : (
                                <Card className="h-[400px] flex flex-col justify-center">
                                    <CardContent className="flex flex-col items-center justify-center py-12">
                                        <Github className="h-16 w-16 text-muted-foreground mb-6" />
                                        <h3 className="text-xl font-medium mb-2">
                                            Login Required
                                        </h3>
                                        <p className="text-muted-foreground text-center max-w-md">
                                            Please log in with GitHub on the
                                            left to submit your API service.
                                        </p>
                                    </CardContent>
                                </Card>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
