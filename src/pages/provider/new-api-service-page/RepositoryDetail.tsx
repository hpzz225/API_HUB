import { useState, useCallback } from 'react';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Save, Send, AlertCircle, FileCode } from 'lucide-react';
import { Form } from '@/components/ui/form';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { UseFormReturn } from 'react-hook-form';
import { useCategories, useTags } from '@/hooks/use-api';
import { BasicInfoTab } from '@/components/provider/new-api-service/configure-tabs/basic-info-tab';
import { DockerComposeTab } from '@/components/provider/new-api-service/configure-tabs/docker-compose-tab';
import { ServicesTab } from '@/components/provider/new-api-service/configure-tabs/services-tab';
import { EnvironmentTab } from '@/components/provider/new-api-service/configure-tabs/environment-tab';
import { ReviewTab } from '@/components/provider/new-api-service/configure-tabs/review-tab';
import { useBeforeUnload } from '@/hooks/use-before-unload';
import { StepId } from '@/types';
import type {
    FetchRepoFilesBodyType,
    RepositoryType,
    SubmitApiBodyType,
} from '@/validation/repositorySchema';
import { useGitHubActions } from '@/hooks/use-github-actions';

interface RepositoryDetailProps {
    form: UseFormReturn<SubmitApiBodyType>;
    activeStep: StepId;
    setActiveStep: (tab: StepId) => void;
    selectedRepo: RepositoryType | null;
    onSubmit: (data: SubmitApiBodyType) => void;
    isLoading: boolean;
    isLoadingFiles: boolean;
    onSaveDraft: () => void;
    isSavingDraft: boolean;
}

export function RepositoryDetail({
    form,
    activeStep,
    setActiveStep,
    selectedRepo,
    onSubmit,
    isLoading,
    isLoadingFiles,
    onSaveDraft,
    isSavingDraft,
}: RepositoryDetailProps) {
    const [dockerComposeFilePath, setDockerComposeFilePath] =
        useState('docker-compose.yml');
    const [fileError, setFileError] = useState<string | null>(null);
    const categoryAction = useCategories();
    const tagAction = useTags();
    const { fetchRepoFiles, extractEnvVars } = useGitHubActions();

    // Warn user about unsaved changes
    useBeforeUnload(form.formState.isDirty && !form.formState.isSubmitted);

    const handleLoadDockerCompose = useCallback(() => {
        if (!selectedRepo) return;

        // Reset các trường trước khi tải file
        form.resetField('dockerCompose');
        form.resetField('documentation');
        form.resetField('convertedCompose');
        form.resetField('environmentVariables'); // Reset environmentVariables để tránh dữ liệu cũ
        setFileError(null);

        const githubToken = localStorage.getItem('github_token');
        const branch = form.getValues('branch') || selectedRepo.default_branch;
        const requestParams: FetchRepoFilesBodyType = {
            fullName: selectedRepo.full_name,
            branch,
            dockerComposeFilePath:
                dockerComposeFilePath || 'docker-compose.yml',
            accessToken: githubToken ?? '',
        };
        console.log('Fetching repo files with params:', requestParams);
        fetchRepoFiles.mutate(requestParams, {
            onSuccess: (data) => {
                const dockerComposeContent = data.data.dockerCompose || '';
                const documentationContent = data.data.documentation || '';

                if (!dockerComposeContent) {
                    setFileError(
                        'File Docker Compose rỗng hoặc không tìm thấy.'
                    );
                } else {
                    form.setValue('dockerCompose', dockerComposeContent, {
                        shouldValidate: true,
                    });
                    // Gọi extractEnvVars để trích xuất biến môi trường
                    extractEnvVars.mutate(dockerComposeContent, {
                        onSuccess: (envData) => {
                            // Kiểm tra dữ liệu trả về
                            if (
                                envData.data &&
                                typeof envData.data === 'object' &&
                                Object.keys(envData.data).length > 0
                            ) {
                                form.setValue(
                                    'environmentVariables',
                                    envData.data,
                                    {
                                        shouldValidate: true,
                                    }
                                );
                            } else {
                                setFileError(
                                    'Cannot extract environment variables from Docker Compose.'
                                );
                            }
                        },
                        onError: (error) => {
                            setFileError(
                                'Cannot extract environment variables from Docker Compose.'
                            );
                            console.error('Extract env vars error:', error);
                        },
                    });
                }

                if (!documentationContent) {
                    setFileError((prev) =>
                        prev
                            ? `${prev} File README empty or not found..`
                            : 'File README empty or not found.'
                    );
                } else {
                    form.setValue('documentation', documentationContent, {
                        shouldValidate: true,
                    });
                }

                if (
                    data.data.convertedCompose &&
                    data.data.convertedCompose.length > 0
                ) {
                    const currentCompose =
                        form.getValues('convertedCompose') || [];
                    const processedCompose = data.data.convertedCompose.map(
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

                // Kích hoạt xác thực cho tất cả các trường liên quan
                form.trigger([
                    'dockerCompose',
                    'documentation',
                    'environmentVariables',
                    'convertedCompose',
                ]);
            },
            onError: () => {
                setFileError('Error fetching files from repository');
            },
        });
    }, [
        selectedRepo,
        form,
        dockerComposeFilePath,
        fetchRepoFiles,
        extractEnvVars,
    ]);

    const hasTabErrors = (tabName: StepId) => {
        const formErrors = form.formState.errors;

        switch (tabName) {
            case StepId.Information:
                return !!(
                    formErrors.name ||
                    formErrors.description ||
                    formErrors.logoUrl ||
                    formErrors.categoryId ||
                    formErrors.tagIds
                );
            case StepId.DockerCompose:
                return !!(
                    formErrors.branch ||
                    formErrors.dockerCompose ||
                    formErrors.documentation
                );
            case StepId.Services:
                return !!formErrors.convertedCompose;
            case StepId.Environment:
                return !!formErrors.environmentVariables;
            default:
                return false;
        }
    };

    const renderContent = () => {
        if (!selectedRepo) {
            return (
                <div className="h-full flex items-center justify-center">
                    <p className="text-muted-foreground">
                        Please select a repository from the list to continue.
                    </p>
                </div>
            );
        }

        if (isLoadingFiles) {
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

        switch (activeStep) {
            case StepId.Information:
                return (
                    <BasicInfoTab
                        form={form}
                        selectedRepo={selectedRepo}
                        categoryAction={categoryAction}
                        tagAction={tagAction}
                    />
                );
            case StepId.DockerCompose:
                return (
                    <DockerComposeTab
                        form={form}
                        selectedRepo={selectedRepo}
                        onLoadDockerCompose={handleLoadDockerCompose}
                        isLoading={isLoadingFiles}
                        fileError={fileError}
                        dockerComposeFilePath={dockerComposeFilePath}
                        setDockerComposeFilePath={setDockerComposeFilePath}
                    />
                );
            case StepId.Services:
                return <ServicesTab form={form} />;
            case StepId.Environment:
                return (
                    <EnvironmentTab
                        form={form}
                        isLoadingEnvVars={extractEnvVars.isLoading}
                    />
                );
            case StepId.Review:
                return <ReviewTab form={form} />;
            default:
                return null;
        }
    };

    return (
        <Card className="h-[600px] flex flex-col">
            {selectedRepo ? (
                <Form {...form}>
                    <form
                        className="flex flex-col h-full"
                        onSubmit={form.handleSubmit(onSubmit)}
                    >
                        <CardHeader className="p-3 border-b flex-shrink-0">
                            <Tabs
                                value={activeStep}
                                onValueChange={(value) =>
                                    setActiveStep(value as StepId)
                                }
                                className="w-full"
                            >
                                <TabsList className="grid grid-cols-5 w-full">
                                    <TabsTrigger
                                        value={StepId.Information}
                                        className={
                                            hasTabErrors(StepId.Information)
                                                ? 'text-destructive'
                                                : ''
                                        }
                                    >
                                        Basic Information
                                        {hasTabErrors(StepId.Information) && (
                                            <AlertCircle className="h-3 w-3 ml-1 text-destructive" />
                                        )}
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value={StepId.DockerCompose}
                                        className={
                                            hasTabErrors(StepId.DockerCompose)
                                                ? 'text-destructive'
                                                : ''
                                        }
                                    >
                                        Docker Compose
                                        {hasTabErrors(StepId.DockerCompose) && (
                                            <AlertCircle className="h-3 w-3 ml-1 text-destructive" />
                                        )}
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value={StepId.Services}
                                        className={
                                            hasTabErrors(StepId.Services)
                                                ? 'text-destructive'
                                                : ''
                                        }
                                    >
                                        Services
                                        {hasTabErrors(StepId.Services) && (
                                            <AlertCircle className="h-3 w-3 ml-1 text-destructive" />
                                        )}
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value={StepId.Environment}
                                        className={
                                            hasTabErrors(StepId.Environment)
                                                ? 'text-destructive'
                                                : ''
                                        }
                                    >
                                        Environment
                                        {hasTabErrors(StepId.Environment) && (
                                            <AlertCircle className="h-3 w-3 ml-1 text-destructive" />
                                        )}
                                    </TabsTrigger>
                                    <TabsTrigger value={StepId.Review}>
                                        Review
                                    </TabsTrigger>
                                </TabsList>
                            </Tabs>
                        </CardHeader>

                        <CardContent className="p-0 flex-1 overflow-hidden">
                            <div
                                style={{ height: 'calc(600px - 120px)' }}
                                className="overflow-y-auto overflow-x-hidden relative"
                            >
                                <div className="absolute inset-0 overflow-y-auto overflow-x-hidden">
                                    {renderContent()}
                                </div>
                            </div>
                        </CardContent>

                        <CardFooter className="border-t bg-muted/10 p-3 flex-shrink-0">
                            <div className="flex w-full items-center">
                                <div className="flex-shrink-0">
                                    <Button
                                        variant="outline"
                                        type="button"
                                        onClick={onSaveDraft}
                                        disabled={
                                            isLoading ||
                                            isSavingDraft ||
                                            !form.formState.isValid
                                        }
                                        aria-label="Save as draft"
                                        className="gap-2"
                                    >
                                        {isSavingDraft ? (
                                            <>
                                                <Loader2
                                                    className="h-4 w-4 animate-spin"
                                                    aria-hidden="true"
                                                />
                                                <span>Saving...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Save
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                />
                                                <span>Save draft</span>
                                            </>
                                        )}
                                    </Button>
                                </div>

                                <div className="flex-1 flex justify-center min-h-[36px] px-2">
                                    {Object.keys(form.formState.errors).length >
                                        0 && (
                                        <Alert
                                            variant="destructive"
                                            className="py-1 px-3 flex items-center h-9 w-full max-w-md"
                                        >
                                            <div className="flex items-center">
                                                <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                                                <AlertDescription className="text-xs overflow-hidden text-ellipsis">
                                                    Please fix the errors before
                                                    submitting.
                                                </AlertDescription>
                                            </div>
                                        </Alert>
                                    )}
                                </div>

                                <div className="flex-shrink-0 flex space-x-2">
                                    {activeStep !== StepId.Review && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() =>
                                                setActiveStep(StepId.Review)
                                            }
                                            disabled={
                                                isLoading ||
                                                isSavingDraft ||
                                                Object.keys(
                                                    form.formState.errors
                                                ).length > 0
                                            }
                                        >
                                            Review
                                        </Button>
                                    )}
                                    <Button
                                        type="submit"
                                        disabled={
                                            isLoading ||
                                            isSavingDraft ||
                                            Object.keys(form.formState.errors)
                                                .length > 0
                                        }
                                        aria-label="Submit API service"
                                        className="gap-2"
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2
                                                    className="h-4 w-4 animate-spin"
                                                    aria-hidden="true"
                                                />
                                                <span>Submitting...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Send
                                                    className="h-4 w-4"
                                                    aria-hidden="true"
                                                />
                                                <span>Submit API Service</span>
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </div>
                        </CardFooter>
                    </form>
                </Form>
            ) : (
                <div className="h-full flex items-center justify-center">
                    <div className="text-center p-6">
                        <div className="mb-4 flex justify-center">
                            <FileCode className="h-16 w-16 text-muted-foreground" />
                        </div>
                        <h3 className="text-xl font-medium mb-2">
                            No Repository Selected
                        </h3>
                        <p className="text-muted-foreground max-w-md">
                            Please select a repository from the list on the left
                            to configure your API service.
                        </p>
                    </div>
                </div>
            )}
        </Card>
    );
}
