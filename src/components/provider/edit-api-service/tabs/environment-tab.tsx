import type { UseFormReturn } from 'react-hook-form';
import type { SubmitApiBodyType } from '@/validation/repositorySchema';
import {
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Lock, Plus, Trash2, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface EnvironmentTabProps {
    form: UseFormReturn<SubmitApiBodyType>;
    isEditable: boolean;
    isLoadingEnvVars?: boolean;
}

export function EnvironmentTab({
    form,
    isEditable,
    isLoadingEnvVars = false,
}: EnvironmentTabProps) {
    const addEnvironmentVariable = () => {
        const currentEnvVars = { ...form.getValues('environmentVariables') };
        let newKey = 'NEW_VAR';
        let counter = 1;
        while (currentEnvVars[newKey]) {
            newKey = `NEW_VAR_${counter}`;
            counter++;
        }
        currentEnvVars[newKey] = '';
        form.setValue('environmentVariables', currentEnvVars, {
            shouldValidate: true,
        });
    };

    const removeEnvironmentVariable = (key: string) => {
        const currentEnvVars = { ...form.getValues('environmentVariables') };
        delete currentEnvVars[key];
        form.setValue('environmentVariables', currentEnvVars, {
            shouldValidate: true,
        });
    };

    const updateEnvironmentVariableKey = (oldKey: string, newKey: string) => {
        const currentEnvVars = { ...form.getValues('environmentVariables') };
        const value = currentEnvVars[oldKey];
        delete currentEnvVars[oldKey];
        currentEnvVars[newKey] = value;
        form.setValue('environmentVariables', currentEnvVars, {
            shouldValidate: true,
        });
    };

    const updateEnvironmentVariableValue = (key: string, value: string) => {
        const currentEnvVars = { ...form.getValues('environmentVariables') };
        currentEnvVars[key] = value;
        form.setValue('environmentVariables', currentEnvVars, {
            shouldValidate: true,
        });
    };

    return (
        <div className="space-y-6 p-6">
            {isLoadingEnvVars ? (
                <div className="flex items-center justify-center p-4">
                    <Loader2 className="h-6 w-6 animate-spin text-primary mr-2" />
                    <span>Extracting environment variables...</span>
                </div>
            ) : (
                <FormField
                    control={form.control}
                    name="environmentVariables"
                    render={({ field }) => (
                        <FormItem>
                            <div className="flex items-center justify-between mb-4">
                                <FormLabel className="text-base">
                                    Environment Variables
                                </FormLabel>
                                <Badge variant="outline">
                                    {Object.keys(field.value || {}).length}{' '}
                                    variables
                                </Badge>
                            </div>
                            <div className="space-y-4">
                                {Object.keys(field.value || {}).length > 0 ? (
                                    <div className="border rounded-md overflow-hidden">
                                        <div className="grid grid-cols-12 gap-2 p-3 bg-muted font-medium text-sm">
                                            <div className="col-span-5">
                                                Key
                                            </div>
                                            <div className="col-span-6">
                                                Value
                                            </div>
                                            <div className="col-span-1"></div>
                                        </div>
                                        <div className="divide-y">
                                            {Object.entries(
                                                field.value || {}
                                            ).map(([key, value], index) => (
                                                <div
                                                    key={index}
                                                    className="grid grid-cols-12 gap-2 p-3 items-center"
                                                >
                                                    <div className="col-span-5">
                                                        {isEditable ? (
                                                            <Input
                                                                value={key}
                                                                onChange={(e) =>
                                                                    updateEnvironmentVariableKey(
                                                                        key,
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                                placeholder="KEY"
                                                            />
                                                        ) : (
                                                            <div className="font-mono text-sm bg-muted/50 p-2 rounded">
                                                                {key}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="col-span-6">
                                                        {isEditable ? (
                                                            <Input
                                                                value={
                                                                    value as string
                                                                }
                                                                onChange={(e) =>
                                                                    updateEnvironmentVariableValue(
                                                                        key,
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                                placeholder="VALUE"
                                                            />
                                                        ) : (
                                                            <div className="font-mono text-sm bg-muted/50 p-2 rounded flex items-center">
                                                                <Lock className="h-3 w-3 mr-2 text-muted-foreground" />
                                                                <span>
                                                                    ••••••••
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="col-span-1 flex justify-end">
                                                        {isEditable && (
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                type="button"
                                                                onClick={(
                                                                    e
                                                                ) => {
                                                                    e.preventDefault();
                                                                    removeEnvironmentVariable(
                                                                        key
                                                                    );
                                                                }}
                                                                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="border rounded-md p-8 text-center">
                                        <Lock className="h-10 w-10 text-muted-foreground mx-auto mb-4" />
                                        <p className="text-muted-foreground">
                                            No environment variables defined
                                        </p>
                                    </div>
                                )}
                                {isEditable && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            addEnvironmentVariable();
                                        }}
                                        className="mt-2"
                                    >
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Environment Variable
                                    </Button>
                                )}
                            </div>
                            <FormDescription>
                                Define environment variables that your API
                                service requires
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            )}
        </div>
    );
}
