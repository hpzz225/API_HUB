'use client';
import type {
    SubmitApiBodyType,
    ConvertedComposeItemSchemaType,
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
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
    FileCode,
    Database,
    Lock,
    InfoIcon,
    Check,
    X,
    AlertCircle,
} from 'lucide-react';

interface ServicesTabProps {
    form: UseFormReturn<SubmitApiBodyType>;
}

export function ServicesTab({ form }: ServicesTabProps) {
    const convertedCompose = form.watch('convertedCompose') || [];

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Detected Services</h3>
                <Badge variant="outline" className="ml-2">
                    {convertedCompose.length} services
                </Badge>
            </div>

            {convertedCompose.length === 0 ? (
                <Alert className="bg-muted/30">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        No services detected. Please load a Docker Compose file
                        first.
                    </AlertDescription>
                </Alert>
            ) : (
                <div className="space-y-4 max-h-[500px]  pr-2">
                    {convertedCompose.map(
                        (
                            service: ConvertedComposeItemSchemaType,
                            index: number
                        ) => (
                            <div key={index} className="border rounded-md p-4">
                                <div className="flex items-center justify-between mb-2">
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
                                                    />{' '}
                                                    <span>Database</span>
                                                </>
                                            ) : (
                                                <>
                                                    <FileCode
                                                        className="h-3 w-3 mr-1"
                                                        aria-hidden="true"
                                                    />{' '}
                                                    <span>Service</span>
                                                </>
                                            )}
                                        </Badge>
                                        <h4 className="font-medium">
                                            {service.serviceName}
                                        </h4>
                                    </div>
                                </div>

                                <Separator className="my-3" role="separator" />

                                {service.isDatabase ? (
                                    <div className="bg-muted/30 rounded-md p-3 flex items-center gap-2">
                                        <Lock
                                            className="h-4 w-4 text-muted-foreground"
                                            aria-hidden="true"
                                        />
                                        <p className="text-sm text-muted-foreground">
                                            Database services do not require a
                                            suffix
                                        </p>
                                    </div>
                                ) : (
                                    // <FormField
                                    //     control={form.control}
                                    //     name={`convertedCompose.${index}.suffix`}
                                    //     render={({ field }) => (
                                    //         <FormItem>
                                    //             <FormLabel>
                                    //                 Suffix
                                    //                 <span className="text-red-500 ml-1">
                                    //                     *
                                    //                 </span>
                                    //             </FormLabel>
                                    //             <FormControl>
                                    //                 <div className="relative">
                                    //                     <Input
                                    //                         placeholder="Enter suffix (e.g. /api)"
                                    //                         {...field}
                                    //                         value={
                                    //                             field.value ||
                                    //                             ''
                                    //                         }
                                    //                         className={`${
                                    //                             field.value &&
                                    //                             !field.value.startsWith(
                                    //                                 '/'
                                    //                             )
                                    //                                 ? 'border-red-500 pr-10'
                                    //                                 : field.value
                                    //                                 ? 'border-green-500 pr-10'
                                    //                                 : ''
                                    //                         }`}
                                    //                         onChange={(e) => {
                                    //                             let value =
                                    //                                 e.target
                                    //                                     .value;
                                    //                             if (
                                    //                                 value &&
                                    //                                 !value.startsWith(
                                    //                                     '/'
                                    //                                 ) &&
                                    //                                 !value.includes(
                                    //                                     '/'
                                    //                                 )
                                    //                             ) {
                                    //                                 value =
                                    //                                     '/' +
                                    //                                     value;
                                    //                             }
                                    //                             field.onChange(
                                    //                                 value
                                    //                             );
                                    //                         }}
                                    //                     />
                                    //                     {field.value && (
                                    //                         <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                    //                             {field.value.startsWith(
                                    //                                 '/'
                                    //                             ) ? (
                                    //                                 <Check className="h-4 w-4 text-green-500" />
                                    //                             ) : (
                                    //                                 <X className="h-4 w-4 text-red-500" />
                                    //                             )}
                                    //                         </div>
                                    //                     )}
                                    //                 </div>
                                    //             </FormControl>
                                    //             <FormDescription className="text-xs flex items-center gap-1">
                                    //                 <InfoIcon className="h-3 w-3" />
                                    //                 Suffix must start with a
                                    //                 forward slash (e.g. /api,
                                    //                 /swagger/index.html)
                                    //             </FormDescription>
                                    //             {field.value &&
                                    //                 !field.value.startsWith(
                                    //                     '/'
                                    //                 ) && (
                                    //                     <p className="text-xs text-red-500 mt-1">
                                    //                         Suffix must start
                                    //                         with a forward slash
                                    //                         (/)
                                    //                     </p>
                                    //                 )}
                                    //             <FormMessage />
                                    //         </FormItem>
                                    //     )}
                                    // />
                                    <FormField
                                        control={form.control}
                                        name={`convertedCompose.${index}.suffix`}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>
                                                    Suffix
                                                    <span className="text-red-500 ml-1">
                                                        *
                                                    </span>
                                                </FormLabel>
                                                <FormControl>
                                                    <div className="relative">
                                                        <Input
                                                            placeholder="Enter suffix (e.g. /api)"
                                                            {...field}
                                                            value={
                                                                field.value ||
                                                                ''
                                                            }
                                                            className={`${
                                                                field.value &&
                                                                !field.value.startsWith(
                                                                    '/'
                                                                )
                                                                    ? 'border-red-500 pr-10'
                                                                    : field.value
                                                                    ? 'border-green-500 pr-10'
                                                                    : ''
                                                            }`}
                                                            onChange={(e) =>
                                                                field.onChange(
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {field.value && (
                                                            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                                                {field.value.startsWith(
                                                                    '/'
                                                                ) ? (
                                                                    <Check className="h-4 w-4 text-green-500" />
                                                                ) : (
                                                                    <X className="h-4 w-4 text-red-500" />
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                </FormControl>
                                                <FormDescription className="text-xs flex items-center gap-1">
                                                    <InfoIcon className="h-3 w-3" />
                                                    Suffix must start with a
                                                    forward slash (e.g. /api,
                                                    /swagger/index.html)
                                                </FormDescription>

                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                )}
                            </div>
                        )
                    )}
                </div>
            )}
        </div>
    );
}
