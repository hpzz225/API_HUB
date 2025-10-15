import { Calendar, Tag } from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { ApiStatusIcon } from '@/components/customs/api-status-icon';
import { formatDate } from '@/lib/utils';
import { ApiDetailSchemaType } from '@/validation/apiSchema';

interface ApiDetailsCardProps {
    data: ApiDetailSchemaType;
    getCategoryName: (id: string) => string;
}

export function ApiDetailsCard({ data, getCategoryName }: ApiDetailsCardProps) {
    return (
        <Card className="mb-6">
            <CardHeader>
                <CardTitle>API Details</CardTitle>
                <CardDescription>
                    Technical information about this API
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                        Submitted:{' '}
                        {formatDate(data.submittedAt) || 'No submission date'}
                    </span>
                </div>
                {data.state && (
                    <div className="flex items-center gap-2">
                        <Tag className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Status: {data.state}</span>
                        <ApiStatusIcon status={data.state} />
                    </div>
                )}
                <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                        Category:{' '}
                        {data.category
                            ? getCategoryName(data.category)
                            : 'No category'}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">
                        Last Updated:{' '}
                        {formatDate(data.updatedAt) || 'No update date'}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
