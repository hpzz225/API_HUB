'use client';

import type React from 'react';
import { useState } from 'react';
import type { SubmitApiBodyType } from '@/validation/repositorySchema';
import type { UseFormReturn } from 'react-hook-form';
import {
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, X, Info, Loader2 } from 'lucide-react';

interface EnvironmentTabProps {
    form: UseFormReturn<SubmitApiBodyType>;
    isLoadingEnvVars: boolean;
}

export function EnvironmentTab({
    form,
    isLoadingEnvVars,
}: EnvironmentTabProps) {
    const [newVarKey, setNewVarKey] = useState('');
    const [newVarValue, setNewVarValue] = useState('');
    const [showHelp, setShowHelp] = useState(false);

    const environmentVariables = form.watch('environmentVariables') || {};

    const addEnvironmentVariable = (e: React.MouseEvent) => {
        e.preventDefault();
        if (!newVarKey.trim()) return;

        const updatedVars = {
            ...environmentVariables,
            [newVarKey]: newVarValue,
        };

        form.setValue('environmentVariables', updatedVars, {
            shouldValidate: true,
        });
        setNewVarKey('');
        setNewVarValue('');
    };

    const removeEnvironmentVariable = (e: React.MouseEvent, key: string) => {
        e.preventDefault();
        const updatedVars = { ...environmentVariables };
        delete updatedVars[key];
        form.setValue('environmentVariables', updatedVars, {
            shouldValidate: true,
        });
    };

    const updateEnvironmentVariable = (key: string, newValue: string) => {
        const updatedVars = {
            ...environmentVariables,
            [key]: newValue,
        };
        form.setValue('environmentVariables', updatedVars, {
            shouldValidate: true,
        });
    };

    const toggleHelp = (e: React.MouseEvent) => {
        e.preventDefault();
        setShowHelp(!showHelp);
    };

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Environment Variables</h3>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={toggleHelp}
                    className="gap-2"
                    type="button"
                >
                    <Info className="h-4 w-4" />
                    {showHelp ? 'Hide Help' : 'Show Help'}
                </Button>
            </div>

            {showHelp && (
                <Alert className="bg-muted/30">
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                        <p className="mb-2">
                            Environment variables are used to configure your API
                            service at runtime.
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                            <li>
                                Use UPPERCASE for variable names (e.g.,
                                DATABASE_URL)
                            </li>
                            <li>
                                Don't include sensitive information like
                                passwords or API keys
                            </li>
                            <li>
                                These variables will be available to your
                                service at runtime
                            </li>
                        </ul>
                    </AlertDescription>
                </Alert>
            )}

            {isLoadingEnvVars ? (
                <div className="flex items-center justify-center p-4">
                    <Loader2 className="h-6 w-6 animate-spin text-primary mr-2" />
                    <span>Extracting environment variables...</span>
                </div>
            ) : (
                <>
                    <p className="text-sm text-muted-foreground">
                        Add or edit environment variables required for your API
                        service. These will be collected from users when they
                        deploy your service.
                    </p>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-base">
                                Add Variable
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr_auto] gap-2">
                                <Input
                                    placeholder="VARIABLE_NAME"
                                    value={newVarKey}
                                    onChange={(e) =>
                                        setNewVarKey(e.target.value)
                                    }
                                    className="font-mono"
                                />
                                <Input
                                    placeholder="Default value (optional)"
                                    value={newVarValue}
                                    onChange={(e) =>
                                        setNewVarValue(e.target.value)
                                    }
                                    className="font-mono"
                                />
                                <Button
                                    onClick={addEnvironmentVariable}
                                    className="w-full md:w-auto"
                                    disabled={!newVarKey.trim()}
                                    type="button"
                                >
                                    Add
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    <FormField
                        control={form.control}
                        name="environmentVariables"
                        render={() => (
                            <FormItem>
                                <FormLabel>Environment Variables</FormLabel>
                                {Object.keys(environmentVariables).length ===
                                0 ? (
                                    <div className="flex items-center justify-center border rounded-md p-6 text-center">
                                        <div className="flex flex-col items-center">
                                            <AlertCircle className="h-6 w-6 text-muted-foreground mb-2" />
                                            <p className="text-muted-foreground">
                                                No environment variables added
                                                yet
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {Object.entries(
                                            environmentVariables
                                        ).map(([key, value]) => (
                                            <div
                                                key={key}
                                                className="flex items-center justify-between border rounded-md p-3 gap-2"
                                            >
                                                <div className="flex flex-col flex-1">
                                                    <span className="font-medium">
                                                        {key}
                                                    </span>
                                                    <Input
                                                        value={value || ''}
                                                        onChange={(e) =>
                                                            updateEnvironmentVariable(
                                                                key,
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder="Default value (optional)"
                                                        className="mt-1 font-mono text-sm"
                                                    />
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={(e) =>
                                                        removeEnvironmentVariable(
                                                            e,
                                                            key
                                                        )
                                                    }
                                                    type="button"
                                                >
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <FormDescription className="text-xs">
                                    Define environment variables your API
                                    service needs
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </>
            )}
        </div>
    );
}
