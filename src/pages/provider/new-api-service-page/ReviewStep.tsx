// import {
//     Check,
//     AlertCircle,
//     FileText,
//     Github,
//     Package,
//     Key,
// } from 'lucide-react';
// import { Alert, AlertDescription } from '@/components/ui/alert';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Separator } from '@/components/ui/separator';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import type { UseFormReturn } from 'react-hook-form';
// import type {
//     RepositoryType,
//     SubmitApiBodyType,
// } from '@/validation/repositorySchema';

// interface ReviewStepProps {
//     form: UseFormReturn<SubmitApiBodyType>;
//     selectedRepo: RepositoryType;
// }

// export function ReviewStep({ form, selectedRepo }: ReviewStepProps) {
//     const formValues = form.getValues();
//     const formErrors = form.formState.errors;
//     const hasErrors = Object.keys(formErrors).length > 0;

//     return (
//         <div className="space-y-6">
//             <div className="flex flex-col space-y-1.5">
//                 <h2 className="text-2xl font-semibold">
//                     Review Your API Service
//                 </h2>
//                 <p className="text-muted-foreground">
//                     Please review all information before submitting your API
//                     service.
//                 </p>
//             </div>

//             {hasErrors && (
//                 <Alert variant="destructive">
//                     <AlertCircle className="h-4 w-4" />
//                     <AlertDescription>
//                         Please complete all required fields:{' '}
//                         {Object.keys(formErrors).join(', ')}
//                     </AlertDescription>
//                 </Alert>
//             )}

//             <Tabs defaultValue="general" className="w-full">
//                 <TabsList className="grid w-full grid-cols-4">
//                     <TabsTrigger value="general">General</TabsTrigger>
//                     <TabsTrigger value="technical">Technical</TabsTrigger>
//                     <TabsTrigger value="environment">Environment</TabsTrigger>
//                     <TabsTrigger value="metadata">Metadata</TabsTrigger>
//                 </TabsList>

//                 <TabsContent value="general" className="space-y-4 pt-4">
//                     <Card>
//                         <CardHeader className="pb-2">
//                             <CardTitle className="text-lg flex items-center">
//                                 <FileText className="h-5 w-5 mr-2" />
//                                 Basic Information
//                             </CardTitle>
//                         </CardHeader>
//                         <CardContent className="space-y-4">
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                 <div className="space-y-1">
//                                     <p className="text-sm font-medium text-muted-foreground">
//                                         API Name
//                                     </p>
//                                     <p className="font-medium">
//                                         {formValues.name || 'Not specified'}
//                                     </p>
//                                 </div>
//                                 <div className="space-y-1">
//                                     <p className="text-sm font-medium text-muted-foreground">
//                                         Description
//                                     </p>
//                                     <p>
//                                         {formValues.description ||
//                                             'No description provided'}
//                                     </p>
//                                 </div>
//                             </div>
//                             <Separator />
//                             <div className="space-y-1">
//                                 <p className="text-sm font-medium text-muted-foreground">
//                                     Documentation
//                                 </p>
//                                 <p className="font-mono text-sm whitespace-pre-wrap">
//                                     {formValues.documentation ||
//                                         'No documentation provided'}
//                                 </p>
//                             </div>
//                         </CardContent>
//                     </Card>

//                     <Card>
//                         <CardHeader className="pb-2">
//                             <CardTitle className="text-lg flex items-center">
//                                 <Github className="h-5 w-5 mr-2" />
//                                 Repository Information
//                             </CardTitle>
//                         </CardHeader>
//                         <CardContent className="space-y-4">
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                 <div className="space-y-1">
//                                     <p className="text-sm font-medium text-muted-foreground">
//                                         Repository
//                                     </p>
//                                     <p className="font-medium">
//                                         {selectedRepo.full_name}
//                                     </p>
//                                 </div>
//                                 <div className="space-y-1">
//                                     <p className="text-sm font-medium text-muted-foreground">
//                                         Branch
//                                     </p>
//                                     <p className="font-medium">
//                                         {formValues.branch ||
//                                             selectedRepo.default_branch}
//                                     </p>
//                                 </div>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </TabsContent>

//                 <TabsContent value="technical" className="space-y-4 pt-4">
//                     <Card>
//                         <CardHeader className="pb-2">
//                             <CardTitle className="text-lg flex items-center">
//                                 <Package className="h-5 w-5 mr-2" />
//                                 Docker Configuration
//                             </CardTitle>
//                         </CardHeader>
//                         <CardContent>
//                             <div className="space-y-4">
//                                 <div className="space-y-1">
//                                     <p className="text-sm font-medium text-muted-foreground">
//                                         Docker Compose File
//                                     </p>
//                                     <p className="font-mono text-sm whitespace-pre-wrap">
//                                         {formValues.dockerCompose ||
//                                             'Not specified'}
//                                     </p>
//                                 </div>
//                                 {formValues.convertedCompose &&
//                                 formValues.convertedCompose.length > 0 ? (
//                                     <div className="space-y-2">
//                                         <p className="text-sm font-medium text-muted-foreground">
//                                             Services
//                                         </p>
//                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                                             {formValues.convertedCompose.map(
//                                                 (service, index) => (
//                                                     <div
//                                                         key={index}
//                                                         className="border rounded-md p-2"
//                                                     >
//                                                         <p className="font-medium">
//                                                             {
//                                                                 service.serviceName
//                                                             }
//                                                         </p>
//                                                         <p className="text-sm text-muted-foreground">
//                                                             Type:{' '}
//                                                             {service.isDatabase
//                                                                 ? 'Database'
//                                                                 : 'Service'}
//                                                         </p>
//                                                         <p className="text-sm text-muted-foreground">
//                                                             Suffix:{' '}
//                                                             {service.suffix ||
//                                                                 'None'}
//                                                         </p>
//                                                     </div>
//                                                 )
//                                             )}
//                                         </div>
//                                     </div>
//                                 ) : (
//                                     <div className="text-sm text-muted-foreground">
//                                         No Docker services configured
//                                     </div>
//                                 )}
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </TabsContent>

//                 <TabsContent value="environment" className="space-y-4 pt-4">
//                     <Card>
//                         <CardHeader className="pb-2">
//                             <CardTitle className="text-lg flex items-center">
//                                 <Key className="h-5 w-5 mr-2" />
//                                 Environment Variables
//                             </CardTitle>
//                         </CardHeader>
//                         <CardContent>
//                             {Array.isArray(formValues.environmentVariables) &&
//                             formValues.environmentVariables.length > 0 ? (
//                                 <div className="space-y-2">
//                                     {formValues.environmentVariables.map(
//                                         (env, index) => (
//                                             <div
//                                                 key={index}
//                                                 className="border rounded-md p-2"
//                                             >
//                                                 <p className="font-medium">
//                                                     {env.key}
//                                                 </p>
//                                                 <p className="text-sm text-muted-foreground">
//                                                     {env.value}
//                                                 </p>
//                                             </div>
//                                         )
//                                     )}
//                                 </div>
//                             ) : (
//                                 <p className="text-muted-foreground">
//                                     No environment variables configured
//                                 </p>
//                             )}
//                         </CardContent>
//                     </Card>
//                 </TabsContent>

//                 <TabsContent value="metadata" className="space-y-4 pt-4">
//                     <Card>
//                         <CardHeader className="pb-2">
//                             <CardTitle className="text-lg">
//                                 Categories & Tags
//                             </CardTitle>
//                         </CardHeader>
//                         <CardContent>
//                             <div className="space-y-4">
//                                 <div className="space-y-1">
//                                     <p className="text-sm font-medium text-muted-foreground">
//                                         Category
//                                     </p>
//                                     <p className="font-medium">
//                                         {formValues.categoryId ||
//                                             'No category selected'}
//                                     </p>
//                                 </div>
//                                 <div className="space-y-2">
//                                     <p className="text-sm font-medium text-muted-foreground">
//                                         Tags
//                                     </p>
//                                     {formValues.tagIds &&
//                                     formValues.tagIds.length > 0 ? (
//                                         <div className="flex flex-wrap gap-2">
//                                             {formValues.tagIds.map(
//                                                 (tag, index) => (
//                                                     <Badge
//                                                         key={index}
//                                                         variant="secondary"
//                                                     >
//                                                         {tag}
//                                                     </Badge>
//                                                 )
//                                             )}
//                                         </div>
//                                     ) : (
//                                         <p className="text-muted-foreground">
//                                             No tags selected
//                                         </p>
//                                     )}
//                                 </div>
//                             </div>
//                         </CardContent>
//                     </Card>

//                     <Card>
//                         <CardHeader className="pb-2">
//                             <CardTitle className="text-lg">
//                                 Logo & Branding
//                             </CardTitle>
//                         </CardHeader>
//                         <CardContent>
//                             <div className="space-y-1">
//                                 <p className="text-sm font-medium text-muted-foreground">
//                                     Logo URL
//                                 </p>
//                                 {formValues.logoUrl ? (
//                                     <div className="flex items-center gap-2">
//                                         <div className="h-10 w-10 rounded-md border overflow-hidden">
//                                             <img
//                                                 src={
//                                                     formValues.logoUrl ||
//                                                     '/placeholder.svg'
//                                                 }
//                                                 alt="API Logo"
//                                                 className="h-full w-full object-cover"
//                                             />
//                                         </div>
//                                         <p className="text-sm break-all">
//                                             {formValues.logoUrl}
//                                         </p>
//                                     </div>
//                                 ) : (
//                                     <p className="text-muted-foreground">
//                                         No logo URL provided
//                                     </p>
//                                 )}
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </TabsContent>
//             </Tabs>

//             <div className="flex items-center">
//                 <div className="flex items-center space-x-2 text-sm">
//                     <Check className="h-4 w-4 text-green-500" />
//                     <span>
//                         All information will be reviewed by our team before
//                         publishing
//                     </span>
//                 </div>
//             </div>
//         </div>
//     );
// }
'use client';

import { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import {
    Loader2,
    AlertCircle,
    FileCode,
    Database,
    Info,
    Copy,
    Check,
    ExternalLink,
    Github,
    GitBranch,
    Lock,
    Unlock,
    RefreshCw,
} from 'lucide-react';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { UseFormReturn } from 'react-hook-form';
import type {
    RepositoryType,
    SubmitApiBodyType,
} from '@/validation/repositorySchema';
import type { CategorySchemaType } from '@/validation/categorySchema';
import type { TagSchemaType } from '@/validation/tagSchema';

interface ReviewStepProps {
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

export const ReviewStep = ({
    form,
    selectedRepo,
    categoryAction,
    tagAction,
}: ReviewStepProps) => {
    const [isLoading, setIsLoading] = useState(true);
    const [copiedField, setCopiedField] = useState<string | null>(null);
    const formValues = form.getValues();

    // Destructure values from categoryAction and tagAction
    const { categories, categoriesLoading } = categoryAction;
    const { tags, tagsLoading } = tagAction;

    useEffect(() => {
        // Set loading state based on categories and tags loading
        setIsLoading(categoriesLoading || tagsLoading);
    }, [categoriesLoading, tagsLoading]);

    // Find selected category name
    const selectedCategory = categories?.find(
        (cat) => cat.id === formValues.categoryId
    );

    // Find selected tag names
    const selectedTags =
        formValues.tagIds
            ?.map((tagId) => {
                const tag = tags?.find((t) => t.id === tagId);
                return tag?.tagName || '';
            })
            .filter(Boolean) || [];

    // Get service information
    const services = formValues.convertedCompose || [];

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary mr-2" />
                <span>Loading review data...</span>
            </div>
        );
    }

    if (categoryAction.categoriesIsError || tagAction.tagsIsError) {
        return (
            <div className="p-6">
                <Alert variant="destructive" className="mb-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        {categoryAction.categoriesIsError
                            ? 'Failed to load categories. '
                            : ''}
                        {tagAction.tagsIsError ? 'Failed to load tags. ' : ''}
                        Please try again.
                    </AlertDescription>
                </Alert>
                <div className="flex gap-2">
                    {categoryAction.categoriesIsError && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => categoryAction.categoriesRefetch()}
                        >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Reload Categories
                        </Button>
                    )}
                    {tagAction.tagsIsError && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => tagAction.tagsRefetch()}
                        >
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Reload Tags
                        </Button>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Review Your API Service</h2>
            <p className="text-sm text-muted-foreground mb-4">
                Please review all information before submitting your API
                service.
            </p>

            <ScrollArea className="h-[calc(600px-200px)] pr-4">
                <div className="space-y-6">
                    {/* Basic Information */}
                    <section className="border rounded-md p-4">
                        <h3 className="text-lg font-semibold mb-3 flex items-center">
                            Basic Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    API Name
                                </p>
                                <p className="font-medium">{formValues.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Category
                                </p>
                                <p className="font-medium">
                                    {selectedCategory?.name || 'Not specified'}
                                </p>
                            </div>
                            <div className="col-span-1 md:col-span-2">
                                <p className="text-sm text-muted-foreground">
                                    Description
                                </p>
                                <p className="whitespace-pre-wrap">
                                    {formValues.description ||
                                        'No description provided'}
                                </p>
                            </div>
                            {formValues.logoUrl && (
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Logo
                                    </p>
                                    <div className="mt-1 w-16 h-16 border rounded overflow-hidden">
                                        <img
                                            src={
                                                formValues.logoUrl ||
                                                '/placeholder.svg'
                                            }
                                            alt="API Logo"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Repository Information */}
                    <section className="border rounded-md p-4">
                        <h3 className="text-lg font-semibold mb-3 flex items-center">
                            Repository Information
                        </h3>
                        <div className="space-y-3">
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
                                            ? 'destructive'
                                            : 'outline'
                                    }
                                >
                                    {selectedRepo.private ? (
                                        <>
                                            <Lock
                                                className="h-3 w-3 mr-1"
                                                aria-hidden="true"
                                            />
                                            Private
                                        </>
                                    ) : (
                                        <>
                                            <Unlock
                                                className="h-3 w-3 mr-1"
                                                aria-hidden="true"
                                            />
                                            Public
                                        </>
                                    )}
                                </Badge>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Branch
                                </p>
                                <div className="flex items-center gap-2">
                                    <GitBranch className="h-4 w-4 text-muted-foreground" />
                                    <span className="font-medium">
                                        {formValues.branch ||
                                            selectedRepo.default_branch}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Repository URL
                                </p>
                                <a
                                    href={`https://github.com/${selectedRepo.full_name}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary flex items-center hover:underline"
                                >
                                    <Github
                                        className="h-4 w-4 mr-1"
                                        aria-hidden="true"
                                    />
                                    {selectedRepo.full_name}
                                    <ExternalLink
                                        className="h-3 w-3 ml-1"
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                        </div>
                    </section>

                    {/* Tags */}
                    <section className="border rounded-md p-4">
                        <h3 className="text-lg font-semibold mb-3 flex items-center">
                            Tags
                        </h3>
                        {selectedTags.length > 0 ? (
                            <div className="flex flex-wrap gap-2">
                                {selectedTags.map((tag, index) => (
                                    <Badge key={index} variant="secondary">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted-foreground">
                                No tags selected
                            </p>
                        )}
                    </section>

                    {/* Services */}
                    {services.length > 0 && (
                        <section className="border rounded-md p-4">
                            <h3 className="text-lg font-semibold mb-3 flex items-center">
                                Services
                                <Badge className="ml-2" variant="outline">
                                    {services.length}{' '}
                                    {services.length === 1
                                        ? 'service'
                                        : 'services'}
                                </Badge>
                            </h3>
                            <div className="space-y-3">
                                {services.map((service, index) => (
                                    <div
                                        key={index}
                                        className="border rounded-md p-3"
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Badge
                                                    variant={
                                                        service.isDatabase
                                                            ? 'default'
                                                            : 'outline'
                                                    }
                                                >
                                                    {service.isDatabase ? (
                                                        <>
                                                            <Database
                                                                className="h-3 w-3 mr-1"
                                                                aria-hidden="true"
                                                            />
                                                            Database
                                                        </>
                                                    ) : (
                                                        <>
                                                            <FileCode
                                                                className="h-3 w-3 mr-1"
                                                                aria-hidden="true"
                                                            />
                                                            Service
                                                        </>
                                                    )}
                                                </Badge>
                                                <h4 className="font-medium">
                                                    {service.serviceName}
                                                </h4>
                                            </div>
                                            <TooltipProvider>
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-6 w-6 p-0"
                                                        >
                                                            <Info className="h-4 w-4" />
                                                            <span className="sr-only">
                                                                Service
                                                                information
                                                            </span>
                                                        </Button>
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>
                                                            {service.isDatabase
                                                                ? 'Database service'
                                                                : 'Application service'}
                                                        </p>
                                                        <p>
                                                            Base Image:{' '}
                                                            {service.baseImage}
                                                        </p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        </div>

                                        <Separator className="my-2" />

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                                            {!service.isDatabase &&
                                                service.suffix && (
                                                    <div>
                                                        <p className="text-muted-foreground">
                                                            Endpoint Suffix
                                                        </p>
                                                        <p className="font-mono bg-muted px-2 py-1 rounded inline-block">
                                                            {service.suffix}
                                                        </p>
                                                    </div>
                                                )}
                                            <div>
                                                <p className="text-muted-foreground">
                                                    Base Image
                                                </p>
                                                <p className="font-mono bg-muted px-2 py-1 rounded inline-block">
                                                    {service.baseImage}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Docker Compose */}
                    {formValues.dockerCompose && (
                        <section className="border rounded-md p-4">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-lg font-semibold flex items-center">
                                    <FileCode
                                        className="h-5 w-5 mr-2"
                                        aria-hidden="true"
                                    />
                                    Docker Compose
                                </h3>
                                <div className="flex items-center gap-1">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                            copyToClipboard(
                                                formValues.dockerCompose || '',
                                                'docker'
                                            )
                                        }
                                        className="h-8 w-8 p-0"
                                    >
                                        {copiedField === 'docker' ? (
                                            <Check className="h-4 w-4" />
                                        ) : (
                                            <Copy className="h-4 w-4" />
                                        )}
                                        <span className="sr-only">
                                            {copiedField === 'docker'
                                                ? 'Copied'
                                                : 'Copy Docker Compose'}
                                        </span>
                                    </Button>
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 w-8 p-0"
                                            >
                                                <ExternalLink className="h-4 w-4" />
                                                <span className="sr-only">
                                                    View Docker Compose
                                                </span>
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-4xl">
                                            <DialogHeader>
                                                <DialogTitle className="flex items-center">
                                                    <FileCode
                                                        className="h-5 w-5 mr-2"
                                                        aria-hidden="true"
                                                    />
                                                    Docker Compose
                                                </DialogTitle>
                                            </DialogHeader>
                                            <div className="bg-muted rounded-md p-4 max-h-[60vh] overflow-auto">
                                                <pre className="text-sm font-mono whitespace-pre-wrap">
                                                    {formValues.dockerCompose}
                                                </pre>
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>
                            <div className="bg-muted rounded-md p-3 max-h-[150px] overflow-auto">
                                <pre className="text-xs font-mono whitespace-pre-wrap">
                                    {formValues.dockerCompose}
                                </pre>
                            </div>
                        </section>
                    )}

                    {/* Documentation */}
                    {formValues.documentation && (
                        <section className="border rounded-md p-4">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="text-lg font-semibold flex items-center">
                                    <FileCode
                                        className="h-5 w-5 mr-2"
                                        aria-hidden="true"
                                    />
                                    Documentation
                                </h3>
                                <div className="flex items-center gap-1">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                            copyToClipboard(
                                                formValues.documentation || '',
                                                'docs'
                                            )
                                        }
                                        className="h-8 w-8 p-0"
                                    >
                                        {copiedField === 'docs' ? (
                                            <Check className="h-4 w-4" />
                                        ) : (
                                            <Copy className="h-4 w-4" />
                                        )}
                                        <span className="sr-only">
                                            {copiedField === 'docs'
                                                ? 'Copied'
                                                : 'Copy Documentation'}
                                        </span>
                                    </Button>
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="h-8 w-8 p-0"
                                            >
                                                <ExternalLink className="h-4 w-4" />
                                                <span className="sr-only">
                                                    View Documentation
                                                </span>
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="max-w-4xl">
                                            <DialogHeader>
                                                <DialogTitle className="flex items-center">
                                                    <FileCode
                                                        className="h-5 w-5 mr-2"
                                                        aria-hidden="true"
                                                    />
                                                    Documentation
                                                </DialogTitle>
                                            </DialogHeader>
                                            <div className="bg-muted rounded-md p-4 max-h-[60vh] overflow-auto">
                                                <pre className="text-sm font-mono whitespace-pre-wrap">
                                                    {formValues.documentation}
                                                </pre>
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>
                            <div className="bg-muted rounded-md p-3 max-h-[150px] overflow-auto">
                                <pre className="text-xs font-mono whitespace-pre-wrap">
                                    {formValues.documentation}
                                </pre>
                            </div>
                        </section>
                    )}

                    {/* Environment Variables */}
                    {Object.keys(formValues.environmentVariables || {}).length >
                        0 && (
                        <section className="border rounded-md p-4">
                            <h3 className="text-lg font-semibold mb-3 flex items-center">
                                Environment Variables
                                <Badge className="ml-2" variant="outline">
                                    {
                                        Object.keys(
                                            formValues.environmentVariables ||
                                                {}
                                        ).length
                                    }{' '}
                                    {Object.keys(
                                        formValues.environmentVariables || {}
                                    ).length === 1
                                        ? 'variable'
                                        : 'variables'}
                                </Badge>
                            </h3>
                            <div className="space-y-2">
                                {Object.entries(
                                    formValues.environmentVariables || {}
                                ).map(([key], index) => (
                                    <div
                                        key={index}
                                        className="flex items-center justify-between bg-muted/50 rounded-md p-2"
                                    >
                                        <div className="flex-1">
                                            <span className="font-mono text-sm">
                                                {key}
                                            </span>
                                        </div>
                                        <div className="flex items-center">
                                            <Badge
                                                variant="outline"
                                                className="mr-2"
                                            >
                                                <Lock className="h-3 w-3 mr-1" />
                                                Secured
                                            </Badge>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </ScrollArea>
        </div>
    );
};
