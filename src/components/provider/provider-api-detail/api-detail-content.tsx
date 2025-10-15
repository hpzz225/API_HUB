import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Avatar } from '@/components/ui/avatar';
import { ApiSchemaType } from '@/validation/apiSchema';
import { Copy, Folder, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { OverviewTab } from './tabs/overview-tab';
import { TechnicalTab } from './tabs/technical-tab';
import { EnvironmentTab } from './tabs/environment-tab';
import { LogsTab } from './tabs/logs-tab';
import { DemoNodeTab } from './tabs/demo-node-tab';
import { getCategoryBadgeColor, getTagBadgeColor } from '@/utils/help';
import { ApiStatusBadge } from '@/components/customs/api-status-badge';
import clsx from 'clsx';

interface ApiDetailContentProps {
    data: ApiSchemaType;
    getCategoryName: (category: string) => string;
    getTagName: (tag: string) => string;
}

export const ApiDetailContent = ({
    data,
    getCategoryName,
    getTagName,
}: ApiDetailContentProps) => {
    const [allEnvVarsVisible, setAllEnvVarsVisible] = useState(false);
    const [visibleEnvVars, setVisibleEnvVars] = useState<
        Record<string, boolean>
    >({});

    const copyToClipboard = (text: string, message: string) => {
        navigator.clipboard.writeText(text);
        toast({
            title: 'Copied to clipboard',
            description: message,
        });
    };

    const toggleAllEnvVars = () => {
        const newState = !allEnvVarsVisible;
        setAllEnvVarsVisible(newState);
        if (Array.isArray(data?.envVariables)) {
            const newVisibility: Record<string, boolean> = {};
            data.envVariables.forEach((env) => {
                newVisibility[env.key] = newState;
            });
            setVisibleEnvVars(newVisibility);
        }
    };

    const toggleEnvVarVisibility = (envName: string) => {
        setVisibleEnvVars((prev) => ({
            ...prev,
            [envName]: !prev[envName],
        }));
    };

    const showDemoNodeTab = !!data.demoNodeId;

    return (
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex items-start gap-4">
                        <Avatar className="h-16 w-16 rounded-md border">
                            {data.logoUrl ? (
                                <img
                                    src={data.logoUrl || '/placeholder.svg'}
                                    alt={`${data.name} logo`}
                                    className="object-cover"
                                />
                            ) : (
                                <div className="bg-primary/10 h-full w-full flex items-center justify-center text-primary font-medium text-xl">
                                    {data.name.substring(0, 2).toUpperCase()}
                                </div>
                            )}
                        </Avatar>
                        <div className="flex-1">
                            <CardTitle className="text-xl">
                                {data.name}
                            </CardTitle>
                            <ApiStatusBadge status={data.state} disableHover />
                            <CardDescription className="mt-1">
                                <div className="flex items-center gap-1">
                                    <Github className="h-4 w-4" />
                                    <span>{data.githubRepo}</span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-6 w-6 ml-1"
                                        onClick={() =>
                                            copyToClipboard(
                                                data.githubRepo,
                                                'Repository name copied to clipboard'
                                            )
                                        }
                                    >
                                        <Copy className="h-3 w-3" />
                                    </Button>
                                </div>
                            </CardDescription>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {data.category && (
                                    <Badge
                                        variant="outline"
                                        className={clsx(
                                            'flex items-center gap-1 text-xs',
                                            getCategoryBadgeColor()
                                        )}
                                    >
                                        <Folder className="h-3 w-3" />
                                        {getCategoryName(data.category)}
                                    </Badge>
                                )}
                                {data.tags &&
                                    data.tags.map((tagId) => (
                                        <Badge
                                            key={tagId}
                                            variant="outline"
                                            className={clsx(
                                                'flex items-center gap-1 text-xs',
                                                getTagBadgeColor()
                                            )}
                                        >
                                            {getTagName(tagId)}
                                        </Badge>
                                    ))}
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <Separator />
                <CardContent className="pt-6">
                    <Tabs defaultValue="overview">
                        <TabsList className="flex flex-wrap gap-2 mb-4">
                            <TabsTrigger
                                value="overview"
                                className="flex-1 text-center min-w-[80px] px-2 py-1"
                            >
                                Overview
                            </TabsTrigger>
                            <TabsTrigger
                                value="technical"
                                className="flex-1 text-center min-w-[80px] px-2 py-1"
                            >
                                Technical
                            </TabsTrigger>
                            <TabsTrigger
                                value="environment"
                                className="flex-1 text-center min-w-[80px] px-2 py-1"
                            >
                                Environment
                            </TabsTrigger>
                            <TabsTrigger
                                value="logs"
                                className="flex-1 text-center min-w-[80px] px-2 py-1"
                            >
                                Logs
                            </TabsTrigger>
                            {showDemoNodeTab && (
                                <TabsTrigger
                                    value="demo-node"
                                    className="flex-1 text-center min-w-[80px] px-2 py-1"
                                >
                                    Demo Node
                                </TabsTrigger>
                            )}
                        </TabsList>

                        <TabsContent value="overview" className="space-y-6">
                            <OverviewTab
                                data={data}
                                getCategoryName={getCategoryName}
                                getTagName={getTagName}
                            />
                        </TabsContent>

                        <TabsContent value="technical" className="space-y-6">
                            <TechnicalTab
                                data={data}
                                copyToClipboard={copyToClipboard}
                            />
                        </TabsContent>

                        <TabsContent value="environment" className="space-y-6">
                            <EnvironmentTab
                                data={data}
                                toggleEnvVarVisibility={toggleEnvVarVisibility}
                                allEnvVarsVisible={allEnvVarsVisible}
                                toggleAllEnvVars={toggleAllEnvVars}
                                visibleEnvVars={visibleEnvVars}
                                copyToClipboard={copyToClipboard}
                            />
                        </TabsContent>

                        <TabsContent value="logs" className="space-y-6">
                            <LogsTab data={data} />
                        </TabsContent>

                        {showDemoNodeTab && (
                            <TabsContent
                                value="demo-node"
                                className="space-y-6"
                            >
                                <DemoNodeTab data={data} />
                            </TabsContent>
                        )}
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
};
