// import { Button } from '@/components/ui/button';
// import { ApiSchemaType } from '@/validation/apiSchema';
// import { Copy, Eye, EyeOff } from 'lucide-react';
// interface EnvironmentTabProps {
//     data: ApiSchemaType;
//     toggleAllEnvVars: () => void;
//     allEnvVarsVisible: boolean;
//     copyToClipboard: (text: string, message: string) => void;
//     visibleEnvVars: Record<string, boolean>;
//     toggleEnvVarVisibility: (envName: string) => void;
// }
// export const EnvironmentTab = ({
//     data,
//     toggleAllEnvVars,
//     allEnvVarsVisible,
//     toggleEnvVarVisibility,
//     visibleEnvVars,
//     copyToClipboard,
// }: EnvironmentTabProps) => {
//     return (
//         <div>
//             <div className="flex justify-between items-center mb-2">
//                 <h3 className="text-lg font-medium">Environment Variables</h3>
//                 {data.envVariables && data.envVariables.length > 0 && (
//                     <Button
//                         variant="outline"
//                         size="sm"
//                         onClick={toggleAllEnvVars}
//                         className="border-green-200 hover:border-green-300 hover:bg-green-50 dark:hover:bg-green-950/30"
//                     >
//                         {allEnvVarsVisible ? (
//                             <>
//                                 <EyeOff className="h-4 w-4 mr-1 text-green-600" />
//                                 <span className="text-green-700 dark:text-green-400">
//                                     Hide All
//                                 </span>
//                             </>
//                         ) : (
//                             <>
//                                 <Eye className="h-4 w-4 mr-1 text-green-600" />
//                                 <span className="text-green-700 dark:text-green-400">
//                                     Show All
//                                 </span>
//                             </>
//                         )}
//                     </Button>
//                 )}
//             </div>
//             {data.envVariables && data.envVariables.length > 0 ? (
//                 <div className="space-y-2">
//                     {data.envVariables.map((env, index) => (
//                         <div
//                             key={index}
//                             className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-md border border-gray-200 dark:border-gray-700 hover:shadow-sm transition-shadow"
//                         >
//                             <div className="flex-1">
//                                 <p className="font-medium text-gray-800 dark:text-gray-200">
//                                     {env.key}
//                                 </p>
//                                 <p className="text-sm text-muted-foreground">
//                                     Value:{' '}
//                                     <code
//                                         className={`px-2 py-0.5 rounded text-xs ${
//                                             visibleEnvVars[env.key]
//                                                 ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
//                                                 : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
//                                         }`}
//                                     >
//                                         {visibleEnvVars[env.key]
//                                             ? env.value
//                                             : '●●●●●●●●'}
//                                     </code>
//                                 </p>
//                             </div>
//                             <div className="flex gap-1">
//                                 <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={() =>
//                                         toggleEnvVarVisibility(env.key)
//                                     }
//                                     title={
//                                         visibleEnvVars[env.key]
//                                             ? 'Hide value'
//                                             : 'Show value'
//                                     }
//                                     className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
//                                 >
//                                     {visibleEnvVars[env.key] ? (
//                                         <EyeOff className="h-4 w-4" />
//                                     ) : (
//                                         <Eye className="h-4 w-4" />
//                                     )}
//                                 </Button>
//                                 <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={() =>
//                                         copyToClipboard(
//                                             env.key,
//                                             `${env.key} copied to clipboard`
//                                         )
//                                     }
//                                     title="Copy key"
//                                     className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
//                                 >
//                                     <Copy className="h-4 w-4" />
//                                 </Button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             ) : (
//                 <p className="text-muted-foreground">
//                     No environment variables configured
//                 </p>
//             )}
//         </div>
//     );
// };
'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { ApiSchemaType } from '@/validation/apiSchema';
import { Copy, Eye, EyeOff, Key, Lock, Settings } from 'lucide-react';
import { useState } from 'react';

interface EnvironmentTabProps {
    data: ApiSchemaType;
    toggleAllEnvVars: () => void;
    allEnvVarsVisible: boolean;
    copyToClipboard: (text: string, message: string) => void;
    visibleEnvVars: Record<string, boolean>;
    toggleEnvVarVisibility: (envName: string) => void;
}

export const EnvironmentTab = ({
    data,
    toggleAllEnvVars,
    allEnvVarsVisible,
    toggleEnvVarVisibility,
    visibleEnvVars,
    copyToClipboard,
}: EnvironmentTabProps) => {
    const [activeTab, setActiveTab] = useState<string>('variables');

    // Convert environment variables to array format if it's an object
    const envVarsArray = Array.isArray(data.envVariables)
        ? data.envVariables
        : data.envVariables && typeof data.envVariables === 'object'
        ? Object.entries(data.envVariables).map(([key, value]) => ({
              key,
              value: typeof value === 'string' ? value : JSON.stringify(value),
          }))
        : [];

    // Check if we have any environment variables
    const hasEnvVars = envVarsArray.length > 0;

    // Separate regular variables from secrets/passwords
    const regularVars = envVarsArray.filter(
        (env) =>
            !env.key.toLowerCase().includes('secret') &&
            !env.key.toLowerCase().includes('password')
    );
    const secretVars = envVarsArray.filter(
        (env) =>
            env.key.toLowerCase().includes('secret') ||
            env.key.toLowerCase().includes('password')
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-lg font-medium">
                        Environment Variables
                    </h3>
                </div>
                {hasEnvVars && (
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={toggleAllEnvVars}
                        className="border-green-200 hover:border-green-300 hover:bg-green-50 dark:hover:bg-green-950/30"
                    >
                        {allEnvVarsVisible ? (
                            <>
                                <EyeOff className="h-4 w-4 mr-1 text-green-600" />
                                <span className="text-green-700 dark:text-green-400">
                                    Hide All
                                </span>
                            </>
                        ) : (
                            <>
                                <Eye className="h-4 w-4 mr-1 text-green-600" />
                                <span className="text-green-700 dark:text-green-400">
                                    Show All
                                </span>
                            </>
                        )}
                    </Button>
                )}
            </div>

            {hasEnvVars ? (
                <Tabs
                    value={activeTab}
                    onValueChange={setActiveTab}
                    className="w-full"
                >
                    <TabsList className="grid grid-cols-2 mb-4">
                        <TabsTrigger value="variables">
                            Variables ({regularVars.length})
                        </TabsTrigger>
                        <TabsTrigger value="secrets">
                            Secrets ({secretVars.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="variables" className="space-y-4">
                        {regularVars.length > 0 ? (
                            <div className="space-y-2">
                                {regularVars.map((env, index) => (
                                    <div
                                        key={index}
                                        className="flex justify-between items-center p-3 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-md border border-gray-200 dark:border-gray-700 hover:shadow-sm transition-shadow"
                                    >
                                        <div className="flex-1">
                                            <div className="flex items-center gap-1.5">
                                                <Key className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                                                <p className="font-medium text-gray-800 dark:text-gray-200">
                                                    {env.key}
                                                </p>
                                            </div>
                                            <p className="text-sm text-muted-foreground mt-1 ml-5">
                                                Value:{' '}
                                                <code
                                                    className={`px-2 py-0.5 rounded text-xs ${
                                                        visibleEnvVars[env.key]
                                                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
                                                    }`}
                                                >
                                                    {visibleEnvVars[env.key]
                                                        ? env.value || '(empty)'
                                                        : '●●●●●●●●'}
                                                </code>
                                            </p>
                                        </div>
                                        <div className="flex gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    toggleEnvVarVisibility(
                                                        env.key
                                                    )
                                                }
                                                title={
                                                    visibleEnvVars[env.key]
                                                        ? 'Hide value'
                                                        : 'Show value'
                                                }
                                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
                                            >
                                                {visibleEnvVars[env.key] ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    copyToClipboard(
                                                        env.value,
                                                        `${env.key} value copied to clipboard`
                                                    )
                                                }
                                                title="Copy value"
                                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
                                            >
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center p-4 bg-muted rounded-md text-muted-foreground">
                                No regular environment variables found
                            </div>
                        )}
                    </TabsContent>

                    <TabsContent value="secrets" className="space-y-4">
                        {secretVars.length > 0 ? (
                            <div className="space-y-2">
                                {secretVars.map((env, index) => (
                                    <div
                                        key={index}
                                        className="flex justify-between items-center p-3 bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/30 rounded-md border border-rose-200 dark:border-rose-800 hover:shadow-sm transition-shadow"
                                    >
                                        <div className="flex-1">
                                            <div className="flex items-center gap-1.5">
                                                <Lock className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                                                <p className="font-medium text-gray-800 dark:text-gray-200">
                                                    {env.key}
                                                </p>
                                            </div>
                                            <p className="text-sm text-muted-foreground mt-1 ml-5">
                                                Value:{' '}
                                                <code
                                                    className={`px-2 py-0.5 rounded text-xs ${
                                                        visibleEnvVars[env.key]
                                                            ? 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300'
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
                                                    }`}
                                                >
                                                    {visibleEnvVars[env.key]
                                                        ? env.value || '(empty)'
                                                        : '●●●●●●●●'}
                                                </code>
                                            </p>
                                        </div>
                                        <div className="flex gap-1">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    toggleEnvVarVisibility(
                                                        env.key
                                                    )
                                                }
                                                title={
                                                    visibleEnvVars[env.key]
                                                        ? 'Hide value'
                                                        : 'Show value'
                                                }
                                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
                                            >
                                                {visibleEnvVars[env.key] ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() =>
                                                    copyToClipboard(
                                                        env.value,
                                                        `${env.key} value copied to clipboard`
                                                    )
                                                }
                                                title="Copy value"
                                                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-200/50 dark:hover:bg-gray-700/50"
                                            >
                                                <Copy className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center p-4 bg-muted rounded-md text-muted-foreground">
                                No secrets or password variables found
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            ) : (
                <Card>
                    <CardContent className="p-6">
                        <div className="flex flex-col items-center justify-center text-center space-y-3">
                            <div className="bg-muted rounded-full p-3">
                                <Settings className="h-6 w-6 text-muted-foreground" />
                            </div>
                            <div className="space-y-1">
                                <h3 className="font-medium">
                                    No Environment Variables
                                </h3>
                                <p className="text-sm text-muted-foreground max-w-md">
                                    This API doesn't have any environment
                                    variables configured. Environment variables
                                    are used to store configuration settings and
                                    secrets.
                                </p>
                            </div>
                            <div className="flex gap-2 mt-2">
                                <Badge variant="outline" className="text-xs">
                                    Configuration
                                </Badge>
                                <Badge variant="outline" className="text-xs">
                                    Settings
                                </Badge>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};
