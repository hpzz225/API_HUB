import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { ApiSchemaType } from '@/validation/apiSchema';
import { Clock, Github } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { formatDateTime } from '@/lib/utils';
import { ApiAvatar } from './ApiAvatar';
import { ApiActionsDropdown } from './ApiActionsDropdown';
import { ApiStatusBadge } from '@/components/customs/api-status-badge';
interface ApiGridViewProps {
    apis: ApiSchemaType[];
    onViewDetails: (id: string) => void;
    onEdit: (id: string) => void;
    isDeleting: boolean;
    onDelete: (id: string, name: string) => Promise<void>;
}

export const ApiGridView = ({
    apis,
    onViewDetails,
    onEdit,
    isDeleting,
    onDelete,
}: ApiGridViewProps) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {apis.map((api) => (
                <Card
                    key={api.id}
                    className="overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200"
                >
                    <CardHeader className="p-4 pb-0">
                        <div className="flex justify-between items-start">
                            <div className="flex items-start gap-3">
                                <ApiAvatar api={api} />
                                <div>
                                    <CardTitle className="text-lg line-clamp-1">
                                        {api.name}
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground mt-1">
                                        <Github className="h-3.5 w-3.5 inline mr-1" />
                                        <span className="align-middle">
                                            {api.githubRepo}
                                        </span>
                                    </p>
                                </div>
                            </div>
                            <ApiActionsDropdown
                                api={api}
                                onViewDetails={onViewDetails}
                                onEdit={onEdit}
                                isDeleting={isDeleting}
                                onDelete={onDelete}
                            />
                        </div>
                    </CardHeader>
                    <CardContent className="p-4 pt-3 flex-grow">
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                            {api.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                            <ApiStatusBadge
                                status={api.state}
                                className="px-2.5 py-0.5"
                                disableHover
                            />
                        </div>
                    </CardContent>
                    <CardFooter className="bg-muted p-4 flex justify-between items-center text-sm border-t">
                        <div className="flex items-center text-muted-foreground">
                            <Clock className="h-3.5 w-3.5 mr-1.5" />
                            <span>
                                {api.submittedAt
                                    ? formatDateTime(api.submittedAt)
                                    : api.createdAt
                                    ? formatDateTime(api.createdAt)
                                    : 'N/A'}
                            </span>
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onViewDetails(api.id)}
                        >
                            View Details
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
};
