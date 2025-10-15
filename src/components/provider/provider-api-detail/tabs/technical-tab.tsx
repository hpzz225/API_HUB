import { CodeViewer } from '@/components/customs/code-viewer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ApiSchemaType } from '@/validation/apiSchema';
import { Code, Copy, Server } from 'lucide-react';

interface TechnicalTabProps {
    data: ApiSchemaType;
    copyToClipboard: (text: string, message: string) => void;
}

export const TechnicalTab = ({ data, copyToClipboard }: TechnicalTabProps) => {
    return (
        <>
            <div>
                <h3 className="text-lg font-medium mb-2">
                    Repository Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3 bg-muted rounded-md">
                        <p className="font-medium">Repository</p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                            {data.githubRepo}
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-5 w-5"
                                onClick={() =>
                                    copyToClipboard(
                                        data.githubRepo,
                                        'Repository name copied to clipboard'
                                    )
                                }
                            >
                                <Copy className="h-3 w-3" />
                            </Button>
                        </p>
                    </div>
                    <div className="p-3 bg-muted rounded-md">
                        <p className="font-medium">Branch</p>
                        <p className="text-sm text-muted-foreground">
                            {data.branch}
                        </p>
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-medium mb-2">
                    Docker Configuration
                </h3>
                {data.dockerCompose ? (
                    <CodeViewer
                        code={data.dockerCompose}
                        // language="yaml"
                        // title="docker-compose.yml"
                    />
                ) : (
                    <p className="text-muted-foreground">
                        No Docker configuration provided
                    </p>
                )}
            </div>

            {data.convertedCompose && data.convertedCompose.length > 0 && (
                <div>
                    <h3 className="text-lg font-medium mb-2">Services</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {data.convertedCompose.map((service, index) => (
                            <div
                                key={index}
                                className={`p-4 rounded-md border shadow-sm ${
                                    service.isDatabase
                                        ? 'bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/40 dark:to-blue-900/30 border-blue-200 dark:border-blue-800'
                                        : 'bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/40 dark:to-purple-900/30 border-purple-200 dark:border-purple-800'
                                }`}
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    {service.isDatabase ? (
                                        <Server className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                                    ) : (
                                        <Code className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                                    )}
                                    <p className="font-medium text-gray-800 dark:text-gray-200">
                                        {service.serviceName}
                                    </p>
                                </div>
                                <div className="text-sm text-muted-foreground space-y-1 mt-1 pl-7">
                                    <p className="flex items-center gap-1">
                                        <span className="font-medium">
                                            Base Image:
                                        </span>
                                        <span className="px-2 py-0.5 bg-black/10 dark:bg-white/10 rounded text-xs font-mono">
                                            {service.baseImage ||
                                                'Custom build'}
                                        </span>
                                    </p>
                                    <p>
                                        <span className="font-medium">
                                            Type:
                                        </span>{' '}
                                        <Badge
                                            variant="outline"
                                            className={
                                                service.isDatabase
                                                    ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 border-blue-200 dark:border-blue-700'
                                                    : 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300 border-purple-200 dark:border-purple-700'
                                            }
                                        >
                                            {service.isDatabase
                                                ? 'Database'
                                                : 'Service'}
                                        </Badge>
                                    </p>
                                    {service.suffix && (
                                        <p>
                                            <span className="font-medium">
                                                Suffix:
                                            </span>{' '}
                                            <span className="text-gray-700 dark:text-gray-300">
                                                {service.suffix}
                                            </span>
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
};
