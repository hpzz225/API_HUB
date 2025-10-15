'use client';

import { useState, useEffect } from 'react';
import type {
    RepositoryType,
    SubmitApiBodyType,
} from '@/validation/repositorySchema';
import type { UseFormReturn } from 'react-hook-form';
import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    AlertCircle,
    FileCode,
    Loader2,
    Asterisk,
    Copy,
    Maximize2,
    Minimize2,
} from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { store } from '@/store/store';

interface DockerComposeTabProps {
    form: UseFormReturn<SubmitApiBodyType>;
    selectedRepo: RepositoryType;
    onLoadDockerCompose: () => void;
    isLoading: boolean;
    fileError: string | null;
    dockerComposeFilePath: string;
    setDockerComposeFilePath: (path: string) => void;
}

export function DockerComposeTab({
    form,
    selectedRepo,
    onLoadDockerCompose,
    isLoading,
    fileError,
    dockerComposeFilePath,
    setDockerComposeFilePath,
}: DockerComposeTabProps) {
    const [isDockerComposeExpanded, setIsDockerComposeExpanded] =
        useState(false);
    const [isDocumentationExpanded, setIsDocumentationExpanded] =
        useState(false);
    const [branches, setBranches] = useState<string[]>([]);
    const [isLoadingBranches, setIsLoadingBranches] = useState(false);
    const [branchError, setBranchError] = useState<string | null>(null);
    // console.log('fileError', fileError);

    // Tải branches khi component được mount
    useEffect(() => {
        getBranches();
    }, [selectedRepo]);

    const getBranches = async () => {
        if (!selectedRepo) return;

        setIsLoadingBranches(true);
        setBranchError(null);

        try {
            const githubToken = localStorage.getItem('github_token');
            const response = await fetch(
                `https://apihub-official.duckdns.org/api/github/branches?fullName=${encodeURIComponent(
                    selectedRepo.full_name
                )}&githubToken=${githubToken ? githubToken : ''}`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${store.getState().auth.token}`,
                    },
                }
            );

            if (!response.ok) throw new Error('Can not load branch');

            const result = await response.json();
            if (result.success && result.data) {
                setBranches(result.data);
                const defaultBranch = selectedRepo.default_branch;
                if (!form.getValues('branch')) {
                    form.setValue(
                        'branch',
                        result.data.includes(defaultBranch)
                            ? defaultBranch
                            : result.data[0],
                        { shouldValidate: true }
                    );
                }
            }
        } catch (error) {
            setBranchError(
                error instanceof Error ? error.message : 'Can not load branch'
            );
            console.error(error);
        } finally {
            setIsLoadingBranches(false);
        }
    };
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="space-y-6 p-6">
            <FormField
                control={form.control}
                name="branch"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>
                            Branch
                            <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
                        </FormLabel>
                        <Select
                            value={field.value || selectedRepo.default_branch}
                            onValueChange={field.onChange}
                            disabled={isLoadingBranches}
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
                                        <SelectItem key={branch} value={branch}>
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
                                <AlertCircle
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                                <AlertDescription>
                                    {branchError}
                                </AlertDescription>
                            </Alert>
                        )}
                        <FormDescription className="text-xs">
                            The branch containing your Docker Compose file
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <div className="flex gap-4 items-end">
                <div className="flex-1">
                    <FormItem>
                        <FormLabel htmlFor="dockerComposeFilePath">
                            Docker Compose File Path
                            <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
                        </FormLabel>
                        <div className="flex gap-4">
                            {' '}
                            <Input
                                id="dockerComposeFilePath"
                                value={dockerComposeFilePath}
                                onChange={(e) =>
                                    setDockerComposeFilePath(e.target.value)
                                }
                                placeholder="docker-compose.yml"
                            />
                            <Button
                                type="button"
                                onClick={onLoadDockerCompose}
                                disabled={isLoading}
                                className="whitespace-nowrap"
                            >
                                {isLoading ? (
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
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{fileError}</AlertDescription>
                </Alert>
            )}

            <div className="grid grid-cols-1 gap-6">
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
                                    {dockerComposeFilePath}
                                </FormLabel>
                                <div className="flex items-center gap-1">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                            copyToClipboard(field.value || '')
                                        }
                                        aria-label="Copy Docker Compose content"
                                    >
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                aria-label="Expand Docker Compose view"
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
                                                    placeholder="No Docker Compose file found in repository"
                                                />
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>
                            <FormControl>
                                <div
                                    className={`transition-all duration-300 ${
                                        isDockerComposeExpanded
                                            ? 'h-[300px]'
                                            : 'h-[150px]'
                                    }`}
                                >
                                    <Textarea
                                        className="font-mono text-sm h-full resize-none"
                                        {...field}
                                        placeholder="No Docker Compose file found in repository"
                                    />
                                </div>
                            </FormControl>
                            <div className="flex justify-center mt-2">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                        setIsDockerComposeExpanded(
                                            !isDockerComposeExpanded
                                        )
                                    }
                                    className="text-xs"
                                >
                                    {isDockerComposeExpanded ? (
                                        <>
                                            <Minimize2 className="h-3 w-3 mr-1" />{' '}
                                            Show Less
                                        </>
                                    ) : (
                                        <>
                                            <Maximize2 className="h-3 w-3 mr-1" />{' '}
                                            Show More
                                        </>
                                    )}
                                </Button>
                            </div>
                            <FormMessage />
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
                                    README.md
                                </FormLabel>
                                <div className="flex items-center gap-1">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                            copyToClipboard(field.value || '')
                                        }
                                        aria-label="Copy Documentation content"
                                    >
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                aria-label="Expand Documentation view"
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
                                                    placeholder="No documentation found in repository"
                                                />
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>
                            <FormControl>
                                <div
                                    className={`transition-all duration-300 ${
                                        isDocumentationExpanded
                                            ? 'h-[300px]'
                                            : 'h-[150px]'
                                    }`}
                                >
                                    <Textarea
                                        className="font-mono text-sm h-full resize-none"
                                        {...field}
                                        placeholder="No documentation found in repository"
                                    />
                                </div>
                            </FormControl>
                            <div className="flex justify-center mt-2">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() =>
                                        setIsDocumentationExpanded(
                                            !isDocumentationExpanded
                                        )
                                    }
                                    className="text-xs"
                                >
                                    {isDocumentationExpanded ? (
                                        <>
                                            <Minimize2 className="h-3 w-3 mr-1" />{' '}
                                            Show Less
                                        </>
                                    ) : (
                                        <>
                                            <Maximize2 className="h-3 w-3 mr-1" />{' '}
                                            Show More
                                        </>
                                    )}
                                </Button>
                            </div>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    );
}
