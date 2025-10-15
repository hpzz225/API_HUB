'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Database, FileCode, Github, Info } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import type { SubmitApiBodyType } from '@/validation/repositorySchema';
import { useCategories, useTags } from '@/hooks/use-api';

interface ReviewTabProps {
    form: UseFormReturn<SubmitApiBodyType>;
}

export function ReviewTab({ form }: ReviewTabProps) {
    const formValues = form.getValues();
    const categoryAction = useCategories();
    const tagAction = useTags();

    // Find category name
    const categoryName =
        categoryAction.categories.find((c) => c.id === formValues.categoryId)
            ?.name || 'Unknown';

    // Find tag names
    const tagNames = formValues.tagIds.map(
        (id) => tagAction.tags.find((t) => t.id === id)?.tagName || 'Unknown'
    );

    return (
        <div className="space-y-6 p-6 min-h-full">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">{formValues.name}</h2>
                <Badge
                    variant="outline"
                    className="bg-primary/10 text-primary border-primary/20"
                >
                    <Github className="h-3 w-3 mr-1" />
                    {formValues.githubRepo}
                </Badge>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">
                                Name
                            </p>
                            <p>{formValues.name}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">
                                Repository
                            </p>
                            <p>{formValues.githubRepo}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">
                                Branch
                            </p>
                            <p>{formValues.branch}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">
                                Category
                            </p>
                            <p>{categoryName}</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm font-medium text-muted-foreground">
                            Description
                        </p>
                        <p className="mt-1">{formValues.description}</p>
                    </div>

                    <div>
                        <p className="text-sm font-medium text-muted-foreground">
                            Tags
                        </p>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {tagNames.map((tag, index) => (
                                <Badge key={index} variant="secondary">
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {formValues.logoUrl && (
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">
                                Logo
                            </p>
                            <div className="mt-2">
                                <img
                                    src={
                                        formValues.logoUrl || '/placeholder.svg'
                                    }
                                    alt="API Logo"
                                    className="h-16 w-16 object-contain rounded border"
                                    onError={(e) =>
                                        (e.currentTarget.src =
                                            '/placeholder.svg')
                                    }
                                />
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Services</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {!formValues.convertedCompose ||
                        formValues.convertedCompose.length === 0 ? (
                            <div className="text-center p-4 text-muted-foreground">
                                <Info className="h-8 w-8 mx-auto mb-2" />
                                <p>No services configured</p>
                            </div>
                        ) : (
                            formValues.convertedCompose.map(
                                (service, index) => (
                                    <div
                                        key={index}
                                        className="border rounded-md p-4"
                                    >
                                        <div className="flex items-center gap-2 mb-2">
                                            <Badge
                                                variant={
                                                    service.isDatabase
                                                        ? 'default'
                                                        : 'outline'
                                                }
                                            >
                                                {service.isDatabase ? (
                                                    <>
                                                        <Database className="h-3 w-3 mr-1" />{' '}
                                                        <span>Database</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <FileCode className="h-3 w-3 mr-1" />{' '}
                                                        <span>Service</span>
                                                    </>
                                                )}
                                            </Badge>
                                            <h4 className="font-medium">
                                                {service.serviceName}
                                            </h4>
                                        </div>

                                        <Separator className="my-2" />

                                        <div className="grid grid-cols-2 gap-2 text-sm">
                                            <div>
                                                <span className="text-muted-foreground">
                                                    Base Image:
                                                </span>{' '}
                                                {service.baseImage}
                                            </div>
                                            {!service.isDatabase && (
                                                <div>
                                                    <span className="text-muted-foreground">
                                                        Suffix:
                                                    </span>{' '}
                                                    {service.suffix || 'None'}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )
                            )
                        )}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">
                        Environment Variables
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {!formValues.environmentVariables ||
                    Object.keys(formValues.environmentVariables).length ===
                        0 ? (
                        <div className="text-center p-4 text-muted-foreground">
                            <Info className="h-8 w-8 mx-auto mb-2" />
                            <p>No environment variables defined</p>
                        </div>
                    ) : (
                        <div className="border rounded-md overflow-hidden">
                            <table className="w-full">
                                <thead className="bg-muted/50">
                                    <tr>
                                        <th className="text-left p-2 font-medium">
                                            Key
                                        </th>
                                        <th className="text-left p-2 font-medium">
                                            Value
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.entries(
                                        formValues.environmentVariables
                                    ).map(([key, value], index) => (
                                        <tr
                                            key={index}
                                            className={
                                                index % 2 === 0
                                                    ? 'bg-muted/20'
                                                    : ''
                                            }
                                        >
                                            <td className="p-2 font-mono text-sm">
                                                {key}
                                            </td>
                                            <td className="p-2 font-mono text-sm">
                                                {value ? '********' : '<empty>'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>

            {formValues.dockerCompose && (
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">
                            Docker Compose
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="border rounded-md p-4 bg-muted/20">
                            <pre className="whitespace-pre-wrap text-sm font-mono overflow-x-auto">
                                {formValues.dockerCompose}
                            </pre>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
