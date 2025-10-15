'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import {
    Github,
    GitBranch,
    Lock,
    Unlock,
    User,
    ExternalLink,
    Loader2,
} from 'lucide-react';
import type { RepositoryType } from '@/validation/repositorySchema';

interface InformationStepProps {
    selectedRepo: RepositoryType | null;
    isLoading?: boolean;
}

export const InformationStep = ({
    selectedRepo,
    isLoading = false,
}: InformationStepProps) => {
    if (isLoading) {
        return (
            <div className="h-full overflow-y-auto">
                <div className="px-4 py-4">
                    <div
                        className="space-y-6 pt-6"
                        aria-busy="true"
                        aria-live="polite"
                    >
                        <div className="flex items-center gap-4">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-5 w-40" />
                                <Skeleton className="h-4 w-24" />
                            </div>
                        </div>
                        <Separator />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-full" />
                        </div>
                        <Card>
                            <CardContent className="p-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-4">
                                        <div>
                                            <Skeleton className="h-4 w-32 mb-2" />
                                            <Skeleton className="h-4 w-full" />
                                        </div>
                                        <div>
                                            <Skeleton className="h-4 w-32 mb-2" />
                                            <Skeleton className="h-10 w-full" />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <Skeleton className="h-4 w-32 mb-2" />
                                            <Skeleton className="h-4 w-full" />
                                        </div>
                                        <div>
                                            <Skeleton className="h-4 w-32 mb-2" />
                                            <Skeleton className="h-6 w-32" />
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        );
    }

    if (!selectedRepo) {
        return (
            <div className="h-full overflow-y-auto">
                <div className="px-4 py-4">
                    <div className="space-y-6 pt-6">
                        <div
                            className="flex items-center justify-center h-full pt-6"
                            role="alert"
                        >
                            <div className="text-center">
                                <Loader2
                                    className="h-8 w-8 animate-spin text-primary mx-auto mb-4"
                                    aria-hidden="true"
                                />
                                <p className="text-muted-foreground">
                                    Loading repository information...
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full overflow-y-auto">
            <div className="px-4 py-4">
                <div className="space-y-6 pt-6">
                    {/* Repository Header */}
                    <section aria-labelledby="repository-header">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full overflow-hidden border bg-gray-100 flex items-center justify-center">
                                    {selectedRepo.owner?.avatar_url ? (
                                        <img
                                            src={
                                                selectedRepo.owner.avatar_url ||
                                                '/placeholder.svg'
                                            }
                                            alt={`${selectedRepo.owner.login}'s avatar`}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <User
                                            className="h-6 w-6 text-gray-400"
                                            aria-hidden="true"
                                        />
                                    )}
                                </div>
                                <div>
                                    <h3
                                        id="repository-header"
                                        className="text-lg font-semibold"
                                    >
                                        {selectedRepo.name}
                                    </h3>
                                    <div className="flex items-center text-sm text-muted-foreground">
                                        <User
                                            className="h-3.5 w-3.5 mr-1"
                                            aria-hidden="true"
                                        />
                                        <span>{selectedRepo.owner.login}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <Badge
                                    variant={
                                        selectedRepo.private
                                            ? 'destructive'
                                            : 'outline'
                                    }
                                    className="flex items-center gap-1"
                                >
                                    {selectedRepo.private ? (
                                        <>
                                            <Lock
                                                className="h-3 w-3"
                                                aria-hidden="true"
                                            />
                                            <span>Private</span>
                                        </>
                                    ) : (
                                        <>
                                            <Unlock
                                                className="h-3 w-3"
                                                aria-hidden="true"
                                            />
                                            <span>Public</span>
                                        </>
                                    )}
                                </Badge>
                            </div>
                        </div>
                    </section>

                    <Separator role="separator" />

                    {/* Repository Description */}
                    <section aria-labelledby="repo-description-heading">
                        <h4
                            id="repo-description-heading"
                            className="text-sm font-medium mb-2"
                        >
                            Description
                        </h4>
                        <p className="text-sm text-muted-foreground">
                            {selectedRepo.description ||
                                'No description provided'}
                        </p>
                    </section>

                    {/* Repository Details */}
                    <section aria-labelledby="repo-details-heading">
                        <h4 id="repo-details-heading" className="sr-only">
                            Repository Details
                        </h4>
                        <Card>
                            <CardContent className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-4">
                                    <div>
                                        <h5 className="text-sm font-medium mb-1">
                                            Repository URL
                                        </h5>
                                        <a
                                            href={`https://github.com/${selectedRepo.full_name}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-primary flex items-center hover:underline"
                                            aria-label={`View ${selectedRepo.name} on GitHub (opens in new tab)`}
                                        >
                                            <Github
                                                className="h-3.5 w-3.5 mr-1.5"
                                                aria-hidden="true"
                                            />
                                            <span>
                                                {selectedRepo.full_name}
                                            </span>
                                            <ExternalLink
                                                className="h-3 w-3 ml-1.5"
                                                aria-hidden="true"
                                            />
                                        </a>
                                    </div>

                                    <div>
                                        <h5 className="text-sm font-medium mb-1">
                                            Clone URL
                                        </h5>
                                        <div className="relative">
                                            <p
                                                className="text-sm text-muted-foreground font-mono bg-muted p-2 rounded overflow-x-auto"
                                                aria-label="Git clone URL"
                                            >
                                                {selectedRepo.clone_url}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <h5 className="text-sm font-medium mb-1">
                                            Owner Profile
                                        </h5>
                                        <a
                                            href={selectedRepo.owner.html_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-primary flex items-center hover:underline"
                                            aria-label={`View ${selectedRepo.owner.login}'s GitHub profile (opens in new tab)`}
                                        >
                                            <User
                                                className="h-3.5 w-3.5 mr-1.5"
                                                aria-hidden="true"
                                            />
                                            <span>
                                                {selectedRepo.owner.login}
                                            </span>
                                            <ExternalLink
                                                className="h-3 w-3 ml-1.5"
                                                aria-hidden="true"
                                            />
                                        </a>
                                    </div>

                                    <div>
                                        <h5 className="text-sm font-medium mb-1">
                                            Default Branch
                                        </h5>
                                        <Badge
                                            variant="outline"
                                            className="flex items-center gap-1"
                                        >
                                            <GitBranch
                                                className="h-3 w-3 mr-1"
                                                aria-hidden="true"
                                            />
                                            <span>
                                                {selectedRepo.default_branch}
                                            </span>
                                        </Badge>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </section>
                </div>
            </div>
        </div>
    );
};
