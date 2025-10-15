import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Github, GitBranch } from 'lucide-react';
import { ApiSchemaType } from '@/validation/apiSchema';

export function RepositoryInfoCard({ apiData }: { apiData: ApiSchemaType }) {
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center">
                    <Github className="h-5 w-5 mr-2 text-muted-foreground" />
                    Repository Information
                </CardTitle>
                <CardDescription>
                    Information about the GitHub repository for this API service
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 bg-muted/50 p-3 rounded-md">
                        <Github className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">
                                Repository
                            </p>
                            <p className="font-medium">{apiData.githubRepo}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 bg-muted/50 p-3 rounded-md">
                        <GitBranch className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">
                                Branch
                            </p>
                            <p className="font-medium">{apiData.branch}</p>
                        </div>
                    </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                    <Badge
                        variant={
                            apiData.state === 'Draft' ? 'outline' : 'default'
                        }
                    >
                        {apiData.state}
                    </Badge>
                    {apiData.submittedAt && (
                        <Badge variant="secondary">
                            Submitted:{' '}
                            {new Date(apiData.submittedAt).toLocaleDateString()}
                        </Badge>
                    )}
                    {apiData.updatedAt && (
                        <Badge variant="secondary">
                            Updated:{' '}
                            {new Date(apiData.updatedAt).toLocaleDateString()}
                        </Badge>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
