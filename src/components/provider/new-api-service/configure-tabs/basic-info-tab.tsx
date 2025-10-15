'use client';

import type React from 'react';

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
import { Badge } from '@/components/ui/badge';

import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Github,
    Loader2,
    AlertCircle,
    RefreshCw,
    Asterisk,
    GitBranch,
    Copy,
    ExternalLink,
} from 'lucide-react';
import { ImageUpload } from '@/components/customs/image-upload';
import type { CategorySchemaType } from '@/validation/categorySchema';
import type { TagSchemaType } from '@/validation/tagSchema';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface BasicInfoTabProps {
    form: UseFormReturn<SubmitApiBodyType>;
    selectedRepo: RepositoryType;
    categoryAction: {
        categories: CategorySchemaType[];
        categoriesLoading: boolean;
        categoriesIsError: boolean;
        categoriesError: Error | null;
        categoriesRefetch: () => void;
    };
    tagAction: {
        tags: TagSchemaType[];
        tagsLoading: boolean;
        tagsIsError: boolean;
        tagsError: Error | null;
        tagsRefetch: () => void;
    };
}

export function BasicInfoTab({
    form,
    selectedRepo,
    categoryAction,
    tagAction,
}: BasicInfoTabProps) {
    const [copySuccess, setCopySuccess] = useState<string | null>(null);

    const handleTagToggle = (tagId: string) => {
        const currentTags = form.getValues('tagIds') || [];
        if (currentTags.includes(tagId)) {
            form.setValue(
                'tagIds',
                currentTags.filter((id) => id !== tagId),
                { shouldValidate: true }
            );
        } else {
            form.setValue('tagIds', [...currentTags, tagId], {
                shouldValidate: true,
            });
        }
    };

    const copyToClipboard = (
        event: React.MouseEvent,
        text: string,
        type: string
    ) => {
        // Prevent the event from bubbling up to the form
        event.preventDefault();
        event.stopPropagation();

        navigator.clipboard.writeText(text).then(
            () => {
                setCopySuccess(`${type} copied!`);
                setTimeout(() => setCopySuccess(null), 2000);
            },
            () => {
                setCopySuccess('Failed to copy');
                setTimeout(() => setCopySuccess(null), 2000);
            }
        );
    };

    return (
        <div className="space-y-6 p-6">
            {/* Repository Information Section */}
            <div className="bg-muted/30 rounded-lg p-4 border">
                <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-10 w-10 border">
                        <AvatarImage
                            src={
                                selectedRepo.owner.avatar_url ||
                                '/placeholder.svg'
                            }
                            alt={selectedRepo.owner.login}
                        />
                        <AvatarFallback>
                            {selectedRepo.owner.login
                                .substring(0, 2)
                                .toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-2">
                            <Badge
                                variant="outline"
                                className="bg-primary/10 text-primary border-primary/20"
                            >
                                <Github
                                    className="h-3 w-3 mr-1"
                                    aria-hidden="true"
                                />
                                {selectedRepo.full_name}
                            </Badge>
                            <Badge
                                variant={
                                    selectedRepo.private
                                        ? 'outline'
                                        : 'secondary'
                                }
                            >
                                {selectedRepo.private ? 'Private' : 'Public'}
                            </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                            Owned by{' '}
                            <a
                                href={selectedRepo.owner.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline inline-flex items-center"
                            >
                                {selectedRepo.owner.login}
                                <ExternalLink className="h-3 w-3 ml-1" />
                            </a>
                        </div>
                    </div>
                </div>

                {selectedRepo.description && (
                    <div className="mb-3">
                        <h4 className="text-sm font-medium mb-1">
                            Description
                        </h4>
                        <p className="text-sm text-muted-foreground">
                            {selectedRepo.description}
                        </p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                    <div>
                        <h4 className="text-sm font-medium mb-1 flex items-center">
                            <GitBranch className="h-4 w-4 mr-1" />
                            Default Branch
                        </h4>
                        <div className="flex items-center">
                            <Badge variant="outline" className="mr-2">
                                {selectedRepo.default_branch}
                            </Badge>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-7 w-7 p-0"
                                            onClick={(e) =>
                                                copyToClipboard(
                                                    e,
                                                    selectedRepo.default_branch,
                                                    'Branch name'
                                                )
                                            }
                                            type="button" // Explicitly set type to button
                                        >
                                            <Copy className="h-3.5 w-3.5" />
                                            <span className="sr-only">
                                                Copy branch name
                                            </span>
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        {copySuccess || 'Copy branch name'}
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium mb-1">Clone URL</h4>
                        <div className="flex items-center">
                            <Input
                                value={selectedRepo.clone_url}
                                readOnly
                                className="h-7 text-xs bg-muted/50"
                                onClick={(e) => e.currentTarget.select()}
                            />
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="h-7 ml-2"
                                            onClick={(e) =>
                                                copyToClipboard(
                                                    e,
                                                    selectedRepo.clone_url,
                                                    'Clone URL'
                                                )
                                            }
                                            type="button" // Explicitly set type to button
                                        >
                                            <Copy className="h-3.5 w-3.5" />
                                            <span className="sr-only">
                                                Copy URL
                                            </span>
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        {copySuccess || 'Copy clone URL'}
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>
                    </div>
                </div>
            </div>

            {/* Original Form Fields */}
            <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>
                            API Name
                            <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
                        </FormLabel>
                        <FormControl>
                            <Input
                                placeholder="Enter API name"
                                {...field}
                                aria-required="true"
                            />
                        </FormControl>
                        <FormDescription className="text-xs mt-1">
                            A clear, descriptive name for your API service
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>
                            Description
                            <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
                        </FormLabel>
                        <FormControl>
                            <Textarea
                                placeholder="Describe your API service..."
                                className="min-h-[100px]"
                                {...field}
                                aria-required="true"
                            />
                        </FormControl>
                        <FormDescription className="text-xs mt-1">
                            Explain what your API does and why it's useful
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="logoUrl"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>
                                API Logo
                                <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
                            </FormLabel>
                            <FormControl>
                                <ImageUpload
                                    onImageUploaded={(url) =>
                                        field.onChange(url)
                                    }
                                    disabled={false}
                                    folder="sample/logo"
                                    initialImage={field.value || ''}
                                />
                            </FormControl>

                            <FormDescription className="text-xs mt-1">
                                Upload an image for your API's logo
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="githubRepo"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>GitHub Repository</FormLabel>
                            <FormControl>
                                <Input
                                    {...field}
                                    disabled
                                    aria-readonly="true"
                                />
                            </FormControl>
                            <FormDescription className="text-xs mt-1">
                                The GitHub repository linked to this API
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>

            <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>
                            Category
                            <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
                        </FormLabel>
                        {categoryAction.categoriesLoading ? (
                            <div className="flex items-center gap-2 h-10 border rounded-md px-3">
                                <Loader2
                                    className="h-4 w-4 animate-spin"
                                    aria-hidden="true"
                                />
                                <span className="text-sm text-muted-foreground">
                                    Loading categories...
                                </span>
                            </div>
                        ) : categoryAction.categoriesError ? (
                            <div className="flex items-center gap-2 text-destructive border border-destructive rounded-md p-2">
                                <AlertCircle
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                />
                                <div>
                                    <p className="text-sm font-medium">
                                        Failed to load categories
                                    </p>
                                    <p className="text-xs">
                                        {categoryAction.categoriesError
                                            ?.message ||
                                            'Please try again later'}
                                    </p>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="ml-auto"
                                    onClick={() =>
                                        categoryAction.categoriesRefetch()
                                    }
                                    aria-label="Retry loading categories"
                                >
                                    <RefreshCw className="h-4 w-4" />
                                </Button>
                            </div>
                        ) : categoryAction.categories.length === 0 ? (
                            <div className="flex items-center gap-2 h-10 border rounded-md px-3">
                                <span className="text-sm text-muted-foreground">
                                    No categories available
                                </span>
                            </div>
                        ) : (
                            <Select
                                onValueChange={field.onChange}
                                value={field.value || ''}
                            >
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {categoryAction.categories.map(
                                        (category) => (
                                            <SelectItem
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </SelectItem>
                                        )
                                    )}
                                </SelectContent>
                            </Select>
                        )}
                        <FormDescription className="text-xs mt-1">
                            Select the category that best fits your API
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <div>
                <FormField
                    control={form.control}
                    name="tagIds"
                    render={() => (
                        <FormItem>
                            <div className="mb-4">
                                <FormLabel>
                                    Tags
                                    <Asterisk className="h-3 w-3 text-red-500 inline ml-1" />
                                </FormLabel>
                                <FormDescription className="text-xs">
                                    Select tags that describe your API (at least
                                    one)
                                </FormDescription>
                            </div>
                            {tagAction.tagsLoading ? (
                                <div className="flex items-center gap-2 h-10 border rounded-md px-3">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span className="text-sm text-muted-foreground">
                                        Loading tags...
                                    </span>
                                </div>
                            ) : tagAction.tagsIsError ? (
                                <div className="flex items-center gap-2 text-destructive border border-destructive rounded-md p-2">
                                    <AlertCircle className="h-4 w-4" />
                                    <div>
                                        <p className="text-sm font-medium">
                                            Failed to load tags
                                        </p>
                                        <p className="text-xs">
                                            {tagAction.tagsError?.message ||
                                                'Please try again later'}
                                        </p>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="ml-auto"
                                        onClick={() => tagAction.tagsRefetch()}
                                    >
                                        <RefreshCw className="h-4 w-4" />
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {tagAction.tags.map((tag) => {
                                        const isSelected = (
                                            form.getValues('tagIds') || []
                                        ).includes(tag.id);
                                        return (
                                            <Badge
                                                key={tag.id}
                                                variant={
                                                    isSelected
                                                        ? 'default'
                                                        : 'outline'
                                                }
                                                className={`cursor-pointer px-3 py-1 ${
                                                    isSelected
                                                        ? 'bg-primary text-primary-foreground'
                                                        : 'hover:bg-primary/10'
                                                }`}
                                                onClick={() =>
                                                    handleTagToggle(tag.id)
                                                }
                                            >
                                                {tag.tagName}
                                            </Badge>
                                        );
                                    })}
                                </div>
                            )}
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    );
}
