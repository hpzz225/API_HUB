import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
    Tooltip,
} from '@/components/ui/tooltip';
import { useGitHubActions } from '@/hooks/use-github-actions';
import { toast } from '@/hooks/use-toast';
import { handleErrorApi } from '@/lib/utils';
import { apiConfig } from '@/services/apiConfig';
import { ApiSchemaType } from '@/validation/apiSchema';
import {
    FetchRepoFilesBodyType,
    SubmitApiBodyType,
} from '@/validation/repositorySchema';
import {
    AlertCircle,
    Copy,
    FileCode,
    FileX,
    Loader2,
    Maximize2,
    RefreshCw,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { UseFormReturn } from 'react-hook-form';

interface DockerComposeTabProps {
    form: UseFormReturn<SubmitApiBodyType>;
    isEditable: boolean;
    apiDetail: ApiSchemaType;
}

export const DockerComposeTab = ({
    form,
    isEditable,
    apiDetail,
}: DockerComposeTabProps) => {
    const [branches, setBranches] = useState<string[]>([]);
    const [isLoadingBranches, setIsLoadingBranches] = useState(false);
    const [branchError, setBranchError] = useState<string | null>(null);
    const [dockerComposeFilePath, setDockerComposeFilePath] =
        useState('docker-compose.yml');
    const [fileError, setFileError] = useState<string | null>(null);
    const [initialBranchLoaded, setInitialBranchLoaded] = useState(false);
    const [hasLoadedFiles, setHasLoadedFiles] = useState(false);

    const { fetchRepoFiles, extractEnvVars } = useGitHubActions();
    const githubToken = localStorage.getItem('github_token');
    const selectedBranch = form.watch('branch') || apiDetail?.branch;

    const getBranches = async () => {
        if (!apiDetail?.githubRepo) return;
        setIsLoadingBranches(true);
        setBranchError(null);
        try {
            const response = await apiConfig.getBranches(
                apiDetail.githubRepo,
                githubToken ?? ''
            );
            if (!response.payload?.success) {
                throw new Error(
                    response.payload?.message || 'Failed to fetch branches'
                );
            }
            const result = response.payload;
            if (result.success && result.data) {
                setBranches(result.data);
                if (!initialBranchLoaded) {
                    const defaultBranch = apiDetail.branch;
                    if (result.data.includes(defaultBranch)) {
                        form.setValue('branch', defaultBranch, {
                            shouldValidate: false,
                        });
                    } else if (result.data.length > 0) {
                        form.setValue('branch', result.data[0], {
                            shouldValidate: false,
                        });
                    }
                    setInitialBranchLoaded(true);
                }
            }
        } catch (error) {
            setBranchError(
                error instanceof Error
                    ? error.message
                    : 'Failed to fetch branches'
            );
            handleErrorApi(error);
        } finally {
            setIsLoadingBranches(false);
        }
    };

    const getRepoFiles = (branch: string) => {
        if (!apiDetail?.githubRepo) return;

        setFileError(null);

        // Reset fields except environmentVariables to preserve existing values
        form.setValue('dockerCompose', '', { shouldValidate: false });
        form.setValue('documentation', '', { shouldValidate: false });
        form.setValue('convertedCompose', [], { shouldValidate: false });

        const requestParams: FetchRepoFilesBodyType = {
            fullName: apiDetail.githubRepo,
            branch,
            dockerComposeFilePath:
                dockerComposeFilePath || 'docker-compose.yml',
            accessToken: githubToken ?? '',
        };

        fetchRepoFiles.mutate(requestParams, {
            onSuccess: (response) => {
                const data = response.data;
                setHasLoadedFiles(true);

                const dockerComposeContent = data.dockerCompose?.trim() || '';
                const documentationContent = data.documentation?.trim() || '';

                if (!dockerComposeContent) {
                    setFileError('Docker Compose file not found or empty');
                } else {
                    form.setValue('dockerCompose', dockerComposeContent, {
                        shouldValidate: true,
                    });
                    extractEnvVars.mutate(dockerComposeContent, {
                        onSuccess: (envData) => {
                            if (
                                envData.data &&
                                typeof envData.data === 'object' &&
                                Object.keys(envData.data).length > 0
                            ) {
                                const currentEnvVars =
                                    form.getValues('environmentVariables') ||
                                    {};
                                const newEnvVars = envData.data;
                                const mergedEnvVars = {
                                    ...newEnvVars, // New variables from docker-compose.yml
                                    ...currentEnvVars, // Existing variables take precedence
                                };
                                form.setValue(
                                    'environmentVariables',
                                    mergedEnvVars,
                                    { shouldValidate: true }
                                );
                                toast({
                                    title: 'Environment variables updated',
                                    description:
                                        'New variables from Docker Compose have been merged with existing ones.',
                                });
                            } else {
                                setFileError(
                                    'No environment variables found in Docker Compose file.'
                                );
                            }
                        },
                        onError: (error) => {
                            setFileError(
                                'Failed to extract environment variables from Docker Compose file.'
                            );
                            console.error('Extract env vars error:', error);
                        },
                    });
                }

                if (!documentationContent) {
                    setFileError((prev) =>
                        prev
                            ? `${prev}. README.md not found or empty`
                            : 'README.md not found or empty'
                    );
                } else {
                    form.setValue('documentation', documentationContent, {
                        shouldValidate: true,
                    });
                }

                const currentCompose = form.getValues('convertedCompose') || [];
                if (
                    !data.convertedCompose ||
                    data.convertedCompose.length === 0
                ) {
                    form.setValue('convertedCompose', [], {
                        shouldValidate: false,
                    });
                } else {
                    const processedCompose = data.convertedCompose.map(
                        (service) => {
                            const existingService = currentCompose.find(
                                (s) => s.serviceName === service.serviceName
                            );
                            if (service.isDatabase) {
                                return { ...service, suffix: '' };
                            }
                            return {
                                ...service,
                                suffix:
                                    existingService?.suffix ||
                                    service.suffix ||
                                    '',
                            };
                        }
                    );
                    form.setValue('convertedCompose', processedCompose, {
                        shouldValidate: false,
                    });
                }

                form.trigger([
                    'dockerCompose',
                    'documentation',
                    'environmentVariables',
                ]);
            },
            onError: (error) => {
                const errorMessage =
                    error.message || 'Failed to fetch repository files';
                if (
                    errorMessage.toLowerCase().includes('missing') ||
                    errorMessage.toLowerCase().includes('no such file')
                ) {
                    setFileError(`File not found`);
                } else {
                    setFileError(errorMessage);
                }
                form.setValue('convertedCompose', [], {
                    shouldValidate: false,
                });
                handleErrorApi(error);
            },
        });
    };

    useEffect(() => {
        if (apiDetail?.githubRepo) {
            getBranches();
        }
    }, [apiDetail?.githubRepo]);

    useEffect(() => {
        if (apiDetail) {
            if (apiDetail.dockerCompose || apiDetail.documentation) {
                setHasLoadedFiles(true);
            }
        }
    }, [apiDetail]);

    if (fetchRepoFiles.isLoading) {
        return (
            <div
                className="h-full flex flex-col items-center justify-center"
                aria-live="polite"
            >
                <Loader2
                    className="h-8 w-8 animate-spin text-primary mb-4"
                    aria-hidden="true"
                />
                <p className="text-muted-foreground">
                    Loading repository files...
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6 p-6">
            <FormField
                control={form.control}
                name="branch"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>
                            Branch <span className="text-red-500">*</span>
                        </FormLabel>
                        <div className="space-y-2">
                            <Select
                                onValueChange={(value) => {
                                    field.onChange(value);
                                }}
                                value={selectedBranch}
                                disabled={!isEditable || isLoadingBranches}
                            >
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a branch" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {isLoadingBranches ? (
                                        <div className="flex items-center justify-center p-2">
                                            <Loader2
                                                className="h-4 w-4 animate-spin mr-2"
                                                aria-hidden="true"
                                            />
                                            <span>Loading branches...</span>
                                        </div>
                                    ) : branches.length > 0 ? (
                                        branches.map((branch) => (
                                            <SelectItem
                                                key={branch}
                                                value={branch}
                                            >
                                                {branch}
                                            </SelectItem>
                                        ))
                                    ) : (
                                        <div className="p-2 text-sm text-muted-foreground">
                                            No branches found
                                        </div>
                                    )}
                                </SelectContent>
                            </Select>
                            {branchError && (
                                <Alert variant="destructive" className="mt-2">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>
                                        {branchError}
                                    </AlertDescription>
                                </Alert>
                            )}
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={getBranches}
                                disabled={
                                    isLoadingBranches || !apiDetail?.githubRepo
                                }
                                className="mt-1"
                            >
                                {isLoadingBranches ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <RefreshCw className="mr-2 h-4 w-4" />
                                )}
                                Refresh Branches
                            </Button>
                        </div>
                        <FormDescription>
                            The branch to deploy from. Select a branch before
                            loading files.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <div className="flex gap-4 items-end">
                <div className="flex-1">
                    <FormItem>
                        <FormLabel htmlFor="dockerComposeFilePath">
                            Docker Compose File Path{' '}
                            <span className="text-red-500">*</span>
                        </FormLabel>
                        <div className="flex gap-4">
                            <Input
                                id="dockerComposeFilePath"
                                value={dockerComposeFilePath}
                                onChange={(e) =>
                                    setDockerComposeFilePath(e.target.value)
                                }
                                placeholder="docker-compose.yml"
                                disabled={!isEditable}
                            />
                            <Button
                                type="button"
                                onClick={() => getRepoFiles(selectedBranch)}
                                disabled={
                                    fetchRepoFiles.isLoading || !isEditable
                                }
                                className="whitespace-nowrap"
                            >
                                {fetchRepoFiles.isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Loading...
                                    </>
                                ) : (
                                    <>
                                        <FileCode className="mr-2 h-4 w-4" />
                                        Load Files
                                    </>
                                )}
                            </Button>
                        </div>
                        <FormDescription className="text-sm text-muted-foreground mt-2">
                            Path to the Docker Compose file in the repository.
                            Defaults to docker-compose.yml.
                        </FormDescription>
                    </FormItem>
                </div>
            </div>
            {fileError && (
                <Alert variant="destructive">
                    <FileX className="h-4 w-4" />
                    <AlertDescription>{fileError}</AlertDescription>
                </Alert>
            )}
            <FormField
                control={form.control}
                name="dockerCompose"
                render={({ field }) => (
                    <FormItem>
                        <div className="flex items-center justify-between mb-1">
                            <FormLabel className="flex items-center gap-2">
                                <FileCode
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />{' '}
                                Docker Compose{' '}
                                <span className="text-red-500">*</span>
                            </FormLabel>
                            <div className="flex items-center gap-1">
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    navigator.clipboard.writeText(
                                                        field.value || ''
                                                    );
                                                    toast({
                                                        title: 'Copied to clipboard',
                                                        description:
                                                            'Docker Compose content copied to clipboard',
                                                    });
                                                }}
                                            >
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Copy to clipboard</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                        >
                                            <Maximize2 className="h-4 w-4" />
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
                                        <DialogHeader>
                                            <DialogTitle className="flex items-center gap-2">
                                                <FileCode
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                />{' '}
                                                {dockerComposeFilePath}
                                            </DialogTitle>
                                        </DialogHeader>
                                        <div className="flex-1 overflow-hidden">
                                            <Textarea
                                                className="font-mono text-sm h-full min-h-[60vh]"
                                                value={field.value || ''}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder={
                                                    hasLoadedFiles
                                                        ? 'No Docker Compose file found in repository'
                                                        : "Click 'Load Files' to load Docker Compose file"
                                                }
                                                disabled={!isEditable}
                                            />
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </div>
                        <FormControl>
                            <Textarea
                                className="font-mono text-sm min-h-[200px]"
                                {...field}
                                placeholder={
                                    hasLoadedFiles
                                        ? 'No Docker Compose file found in repository'
                                        : "Click 'Load Files' to load Docker Compose file"
                                }
                                disabled={!isEditable}
                            />
                        </FormControl>
                        <FormDescription>
                            Docker Compose configuration for your API service
                        </FormDescription>
                        {hasLoadedFiles && <FormMessage />}
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="documentation"
                render={({ field }) => (
                    <FormItem>
                        <div className="flex items-center justify-between mb-1">
                            <FormLabel className="flex items-center gap-2">
                                <FileCode
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />{' '}
                                Documentation{' '}
                                <span className="text-red-500">*</span>
                            </FormLabel>
                            <div className="flex items-center gap-1">
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    navigator.clipboard.writeText(
                                                        field.value || ''
                                                    );
                                                    toast({
                                                        title: 'Copied to clipboard',
                                                        description:
                                                            'Documentation content copied to clipboard',
                                                    });
                                                }}
                                            >
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Copy to clipboard</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                        >
                                            <Maximize2 className="h-4 w-4" />
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
                                        <DialogHeader>
                                            <DialogTitle className="flex items-center gap-2">
                                                <FileCode
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                />{' '}
                                                README.md
                                            </DialogTitle>
                                        </DialogHeader>
                                        <div className="flex-1 overflow-hidden">
                                            <Textarea
                                                className="font-mono text-sm h-full min-h-[60vh]"
                                                value={field.value || ''}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder={
                                                    hasLoadedFiles
                                                        ? 'No documentation found in repository'
                                                        : "Click 'Load Files' to load README.md"
                                                }
                                                disabled={!isEditable}
                                            />
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </div>
                        <FormControl>
                            <Textarea
                                className="font-mono text-sm min-h-[200px]"
                                {...field}
                                placeholder={
                                    hasLoadedFiles
                                        ? 'No documentation found in repository'
                                        : "Click 'Load Files' to load README.md"
                                }
                                disabled={!isEditable}
                            />
                        </FormControl>
                        <FormDescription>
                            Documentation for your API service
                        </FormDescription>
                        {hasLoadedFiles && <FormMessage />}
                    </FormItem>
                )}
            />
        </div>
    );
};
