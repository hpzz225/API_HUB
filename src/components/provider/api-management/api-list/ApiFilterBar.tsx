import { Filter, RefreshCw, Grid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ApiStatus, ApiStatusType } from '@/validation/apiSchema'; // Import ApiStatus và ApiStatusType

interface ApiFilterBarProps {
    statusFilter: ApiStatusType | 'all';
    setStatusFilter: (status: ApiStatusType | 'all') => void;
    viewMode: 'grid' | 'list';
    setViewMode: (mode: 'grid' | 'list') => void;
    refreshing: boolean;
    handleRefresh: () => void;
}

export function ApiFilterBar({
    statusFilter,
    setStatusFilter,
    viewMode,
    setViewMode,
    refreshing,
    handleRefresh,
}: ApiFilterBarProps) {
    return (
        <div className="flex items-center gap-2 w-full sm:w-auto">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-10">
                        <Filter className="h-4 w-4 mr-2" />
                        {statusFilter === 'all'
                            ? 'All Statuses'
                            : statusFilter.charAt(0).toUpperCase() +
                              statusFilter.slice(1)}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => setStatusFilter('all')}>
                        All Statuses
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {ApiStatus.map((status) => (
                        <DropdownMenuItem
                            key={status}
                            onClick={() => setStatusFilter(status)}
                        >
                            {status}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            <Button
                variant="outline"
                size="sm"
                className="h-10"
                onClick={handleRefresh}
                disabled={refreshing}
            >
                {refreshing ? (
                    <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                    <RefreshCw className="h-4 w-4" />
                )}
            </Button>

            <div className="flex items-center border rounded-md overflow-hidden">
                <Button
                    variant="ghost"
                    size="sm"
                    className={`rounded-none px-3 ${
                        viewMode === 'grid' ? 'bg-muted' : ''
                    }`}
                    onClick={() => setViewMode('grid')}
                >
                    <Grid className="h-4 w-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    className={`rounded-none px-3 ${
                        viewMode === 'list' ? 'bg-muted' : ''
                    }`}
                    onClick={() => setViewMode('list')}
                >
                    <List className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
