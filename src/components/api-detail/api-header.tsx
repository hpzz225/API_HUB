import { Terminal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ApiStatusBadge } from '@/components/customs/api-status-badge';
import { getCategoryBadgeColor, getTagBadgeColor } from '@/utils/help';
import { ApiDetailSchemaType } from '@/validation/apiSchema';

interface ApiHeaderProps {
    data: ApiDetailSchemaType;
    getCategoryName: (id: string) => string;
    getTagName: (id: string) => string;
}

export function ApiHeader({
    data,
    getCategoryName,
    getTagName,
}: ApiHeaderProps) {
    return (
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="h-32 w-32 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                {data.logoUrl ? (
                    <img
                        src={data.logoUrl || '/placeholder.svg'}
                        alt={data.name}
                        className="object-contain h-full w-full"
                    />
                ) : (
                    <Terminal className="h-8 w-8 text-gray-400" />
                )}
            </div>
            <div className="flex-1">
                <h1 className="text-3xl font-bold">{data.name}</h1>
                <div className="flex items-center gap-2 mt-2">
                    {data.category && (
                        <Badge
                            variant="outline"
                            className={getCategoryBadgeColor()}
                        >
                            {getCategoryName(data.category)}
                        </Badge>
                    )}
                    <ApiStatusBadge
                        status={data.state}
                        className="px-2.5 py-0.5"
                        disableHover
                    />
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                    {data.tags.length > 0 ? (
                        data.tags.map((tag: string, index: number) => (
                            <Badge
                                key={index}
                                variant="outline"
                                className={getTagBadgeColor()}
                            >
                                {getTagName(tag)}
                            </Badge>
                        ))
                    ) : (
                        <Badge
                            variant="outline"
                            className="text-xs text-muted-foreground"
                        >
                            No tags available
                        </Badge>
                    )}
                </div>
            </div>
        </div>
    );
}
