'use client';

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Edit, Eye, MoreVertical } from 'lucide-react';

import { ApiSchemaType } from '@/validation/apiSchema';
import { DeleteApiDialog } from './DeleteApiDialog';

interface ApiActionsDropdownProps {
    api: ApiSchemaType;
    onViewDetails: (id: string) => void;
    onEdit: (id: string) => void;
    isDeleting: boolean;
    onDelete: (id: string, name: string) => Promise<void>;
}

export function ApiActionsDropdown({
    api,
    onViewDetails,
    onEdit,
    isDeleting,
    onDelete,
}: ApiActionsDropdownProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onViewDetails(api.id)}>
                    <Eye className="h-4 w-4 mr-2" /> View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onEdit(api.id)}>
                    <Edit className="h-4 w-4 mr-2" /> Edit
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DeleteApiDialog
                    api={api}
                    isDeleting={isDeleting}
                    onDelete={onDelete}
                />
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
