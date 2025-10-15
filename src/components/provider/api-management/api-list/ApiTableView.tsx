import { Button } from '@/components/ui/button';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, Calendar, Tag, Github } from 'lucide-react';

import { ApiSchemaType } from '@/validation/apiSchema';
import { formatDateTime, getApiStatusColor } from '@/lib/utils';
import { ApiAvatar } from './ApiAvatar';
import { ApiActionsDropdown } from './ApiActionsDropdown';
interface ApiTableViewProps {
    apis: ApiSchemaType[];
    onViewDetails: (id: string) => void;
    onEdit: (id: string) => void;
    isDeleting: boolean;
    onDelete: (id: string, name: string) => Promise<void>;
}

export const ApiTableView = ({
    apis,
    onViewDetails,
    onEdit,
    isDeleting,
    onDelete,
}: ApiTableViewProps) => {
    return (
        <div className="border rounded-md overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[300px]">
                            <Button
                                variant="ghost"
                                className="p-0 font-medium flex items-center"
                            >
                                Name <ArrowUpDown className="ml-2 h-4 w-4" />
                            </Button>
                        </TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>
                            <div className="flex items-center">
                                <Tag className="h-4 w-4 mr-2" />
                                Category/Tags
                            </div>
                        </TableHead>
                        <TableHead>
                            <div className="flex items-center">
                                <Github className="h-4 w-4 mr-2" />
                                Repository
                            </div>
                        </TableHead>
                        <TableHead>
                            <div className="flex items-center">
                                <Calendar className="h-4 w-4 mr-2" />
                                Submitted
                            </div>
                        </TableHead>
                        <TableHead className="w-[120px]"></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {apis.map((api) => {
                        const apiWithViewMode = {
                            ...api,
                            id: `${api.id}-table-view`,
                        };

                        return (
                            <TableRow
                                key={api.id}
                                className="hover:bg-muted/50"
                            >
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <ApiAvatar api={apiWithViewMode} />
                                        <div>
                                            <p className="font-medium">
                                                {api.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground line-clamp-1 max-w-[200px]">
                                                {api.description}
                                            </p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge
                                        variant="outline"
                                        className={getApiStatusColor(api.state)}
                                    >
                                        {api.state.charAt(0).toUpperCase() +
                                            api.state.slice(1)}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    {api.tags && api.tags.length > 0 ? (
                                        <div className="flex gap-1 flex-wrap">
                                            {api.tags
                                                .slice(0, 2)
                                                .map((tag, index) => (
                                                    <Badge
                                                        key={index}
                                                        variant="secondary"
                                                        className="text-xs"
                                                    >
                                                        {tag}
                                                    </Badge>
                                                ))}
                                            {api.tags.length > 2 && (
                                                <Badge
                                                    variant="secondary"
                                                    className="text-xs"
                                                >
                                                    +{api.tags.length - 2}
                                                </Badge>
                                            )}
                                        </div>
                                    ) : (
                                        <span className="text-muted-foreground text-xs">
                                            No tags
                                        </span>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <span className="text-xs text-muted-foreground truncate max-w-[150px] inline-block">
                                        {api.githubRepo}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    {formatDateTime(api.submittedAt)}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() =>
                                                onViewDetails(api.id)
                                            }
                                        >
                                            Details
                                        </Button>
                                        <ApiActionsDropdown
                                            api={api}
                                            onViewDetails={onViewDetails}
                                            onEdit={onEdit}
                                            isDeleting={isDeleting}
                                            onDelete={onDelete}
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
};
