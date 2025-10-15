import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileCode, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ApiSchemaType } from '@/validation/apiSchema';

import { formatDate } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ApiStatusBadge } from '../customs/api-status-badge';
interface ApiListProps {
    apis: ApiSchemaType[];

    getCategoryName: (categoryId: string) => string;
    getTagName: (tagId: string) => string;
}

export default function ApiList({
    apis,

    getCategoryName,
    getTagName,
}: ApiListProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-3"
        >
            {apis.map((api) => (
                <Card
                    key={api.id}
                    className="overflow-hidden border border-gray-200 hover:shadow-lg transition-all hover:border-gray-300"
                >
                    <CardContent className="p-3 sm:p-4">
                        <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
                            {/* Logo nhỏ hơn */}
                            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-md bg-gray-50 flex-shrink-0 flex items-center justify-center overflow-hidden border">
                                {api.logoUrl ? (
                                    <img
                                        src={api.logoUrl}
                                        alt={api.name}
                                        className="w-full h-full object-contain"
                                    />
                                ) : (
                                    <div className="text-2xl font-bold text-gray-400">
                                        {api.name.substring(0, 2).toUpperCase()}
                                    </div>
                                )}
                            </div>

                            <div className="flex-grow min-w-0">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <h3 className="font-semibold text-lg truncate">
                                        {api.name}
                                    </h3>
                                    {/* <Badge className="capitalize bg-green-500 text-white text-xs px-2 py-1 hover:bg-green-600 transition-all duration-200 shadow-md">
                                        {api.state}
                                    </Badge>{' '} */}
                                    <ApiStatusBadge
                                        status={api.state}
                                        disableHover
                                    />
                                </div>

                                <div className="flex items-center text-xs text-gray-500 mb-2">
                                    <Calendar className="h-3 w-3 mr-1" />
                                    <span>
                                        Added {formatDate(api.submittedAt)}
                                    </span>
                                </div>

                                <p className="text-xs text-gray-600 line-clamp-3 mb-3">
                                    {api.description &&
                                    api.description.trim() !== ''
                                        ? api.description
                                        : 'No description'}
                                </p>

                                <div className="flex items-center justify-between">
                                    <div className="space-y-2 mb-3">
                                        {/* Hiển thị Category */}
                                        {api.category && (
                                            <div className="flex flex-wrap gap-1">
                                                <Badge
                                                    variant="outline"
                                                    className="text-xs bg-blue-100 text-blue-800"
                                                >
                                                    Category:{' '}
                                                    {getCategoryName(
                                                        api.category
                                                    )}
                                                </Badge>
                                            </div>
                                        )}

                                        {/* Hiển thị Tags */}
                                        <div className="flex flex-wrap gap-1">
                                            {api.tags && api.tags.length > 0 ? (
                                                <>
                                                    {api.tags
                                                        .slice(0, 3)
                                                        .map((tagId) => (
                                                            <Badge
                                                                key={tagId}
                                                                variant="outline"
                                                                className="text-xs bg-gray-200"
                                                            >
                                                                {getTagName(
                                                                    tagId
                                                                )}
                                                            </Badge>
                                                        ))}
                                                    {api.tags.length > 3 && (
                                                        <Badge
                                                            variant="outline"
                                                            className="text-xs bg-gray-200"
                                                        >
                                                            +
                                                            {api.tags.length -
                                                                3}{' '}
                                                            more
                                                        </Badge>
                                                    )}
                                                </>
                                            ) : (
                                                <Badge
                                                    variant="outline"
                                                    className="text-xs bg-gray-200 text-gray-500"
                                                >
                                                    No tags available
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex justify-end">
                                        <Button
                                            asChild
                                            className="h-8 px-3 text-sm"
                                        >
                                            <Link to={`/marketplace/${api.id}`}>
                                                <FileCode className="h-3.5 w-3.5 mr-2" />
                                                View Details
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </motion.div>
    );
}
