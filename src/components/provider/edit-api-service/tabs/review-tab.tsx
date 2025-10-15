import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Database, Info, Lock, Server } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import type { SubmitApiBodyType } from '@/validation/repositorySchema';
import { ApiSchemaType } from '@/validation/apiSchema';
import { getCategoryBadgeColor, getTagBadgeColor } from '@/utils/help';

interface ReviewTabProps {
    form: UseFormReturn<SubmitApiBodyType>;
    isEditable: boolean;
    apiDetail: ApiSchemaType;
    getCategoryName: (categoryId: string) => string;
    getTagName: (tagId: string) => string;
}

export function ReviewTab({
    form,
    isEditable,
    apiDetail,
    getCategoryName,
    getTagName,
}: ReviewTabProps) {
    const hasErrors = Object.keys(form.formState.errors).length > 0;

    return (
        <div className="p-6 space-y-6">
            <h3 className="text-lg font-medium">Review Your API Service</h3>
            <p className="text-muted-foreground">
                Please review your API service details before submitting. Use
                the Submit API button at the bottom of the page to proceed.
            </p>

            {/* Basic Information */}
            <div className="space-y-4">
                <h4 className="text-base font-medium">Basic Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border rounded-md p-4">
                    <div>
                        <p className="text-sm font-medium">API Name</p>
                        <p className="text-sm">{form.getValues('name')}</p>
                    </div>
                    <div>
                        <p className="text-sm font-medium">Description</p>
                        <p className="text-sm">
                            {form.getValues('description')}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm font-medium">Category</p>
                        {form.getValues('categoryId') && (
                            <Badge
                                variant="outline"
                                // className="text-xs bg-blue-100 text-blue-800 py-10"
                                className={getCategoryBadgeColor()}
                            >
                                {getCategoryName(form.getValues('categoryId'))}
                            </Badge>
                        )}
                    </div>
                    <div>
                        <p className="text-sm font-medium">Tags</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                            {form.getValues('tagIds') &&
                                form.getValues('tagIds').map((tagId) => (
                                    <Badge
                                        key={tagId}
                                        variant="outline"
                                        // className="text-xs bg-gray-200"
                                        className={getTagBadgeColor()}
                                    >
                                        {getTagName(tagId)}
                                    </Badge>
                                ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Repository Information */}
            <div className="space-y-4">
                <h4 className="text-base font-medium">
                    Repository Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border rounded-md p-4">
                    <div>
                        <p className="text-sm font-medium">GitHub Repository</p>
                        <p className="text-sm font-mono">
                            {form.getValues('githubRepo')}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm font-medium">Branch</p>
                        <p className="text-sm">{form.getValues('branch')}</p>
                    </div>
                </div>
            </div>

            {/* Docker Compose & Documentation */}
            <div className="space-y-4">
                <h4 className="text-base font-medium">
                    Docker Compose & Documentation
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-md p-4">
                        <p className="text-sm font-medium mb-2">
                            Docker Compose
                        </p>
                        <div className="max-h-[200px] overflow-auto bg-muted/30 p-2 rounded text-xs font-mono">
                            {form.getValues('dockerCompose') ||
                                'No Docker Compose file provided'}
                        </div>
                    </div>
                    <div className="border rounded-md p-4">
                        <p className="text-sm font-medium mb-2">
                            Documentation
                        </p>
                        <div className="max-h-[200px] overflow-auto bg-muted/30 p-2 rounded text-xs font-mono">
                            {form.getValues('documentation') ||
                                'No documentation provided'}
                        </div>
                    </div>
                </div>
            </div>

            {/* Services */}
            <div className="space-y-4">
                <h4 className="text-base font-medium">Services</h4>
                {Array.isArray(form.getValues('convertedCompose')) &&
                form.getValues('convertedCompose').length > 0 ? (
                    <div className="border rounded-md p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {form
                                .getValues('convertedCompose')
                                .map((service, index) => (
                                    <div
                                        key={index}
                                        className="border rounded-md p-3 bg-muted/30"
                                    >
                                        <div className="flex items-center gap-2 mb-2">
                                            {service.isDatabase ? (
                                                <Badge
                                                    variant="default"
                                                    className="mr-2"
                                                >
                                                    <Database className="h-3 w-3 mr-1" />
                                                    Database
                                                </Badge>
                                            ) : (
                                                <Badge
                                                    variant="outline"
                                                    className="mr-2"
                                                >
                                                    <Server className="h-3 w-3 mr-1" />
                                                    Service
                                                </Badge>
                                            )}
                                            <span className="font-medium">
                                                {service.serviceName}
                                            </span>
                                        </div>
                                        <div className="text-xs space-y-1">
                                            <p>
                                                <span className="text-muted-foreground">
                                                    Base Image:
                                                </span>{' '}
                                                {service.baseImage}
                                            </p>
                                            {!service.isDatabase && (
                                                <p>
                                                    <span className="text-muted-foreground">
                                                        Endpoint Suffix:
                                                    </span>{' '}
                                                    {service.suffix ||
                                                        'Not set'}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                ) : (
                    <div className="border rounded-md p-4 text-center text-muted-foreground">
                        No services configured
                    </div>
                )}
            </div>

            {/* Environment Variables */}
            <div className="space-y-4">
                <h4 className="text-base font-medium">Environment Variables</h4>
                {Object.keys(form.getValues('environmentVariables') || {})
                    .length > 0 ? (
                    <div className="border rounded-md p-4">
                        <div className="grid grid-cols-2 gap-4">
                            {Object.entries(
                                form.getValues('environmentVariables') || {}
                            ).map(([key], index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-2"
                                >
                                    <span className="font-mono text-sm">
                                        {key}:
                                    </span>
                                    <div className="font-mono text-sm flex items-center">
                                        <Lock className="h-3 w-3 mr-1 text-muted-foreground" />
                                        <span>••••••••</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="border rounded-md p-4 text-center text-muted-foreground">
                        No environment variables defined
                    </div>
                )}
            </div>

            {/* Validation Errors */}
            {hasErrors && (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Validation Errors</AlertTitle>
                    <AlertDescription>
                        Please fix the following errors before submitting:
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                            {Object.entries(form.formState.errors).map(
                                ([field, error]) => (
                                    <li key={field}>
                                        {field}: {error.message?.toString()}
                                    </li>
                                )
                            )}
                        </ul>
                    </AlertDescription>
                </Alert>
            )}

            {/* View Only Message */}
            {!isEditable && (
                <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>View Only Mode</AlertTitle>
                    <AlertDescription>
                        This API is in <strong>{apiDetail.state}</strong> state
                        and cannot be edited or submitted again.
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
}
