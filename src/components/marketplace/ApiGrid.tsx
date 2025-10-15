import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileCode, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ApiSchemaType } from '@/validation/apiSchema';

import { formatDate } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ApiStatusBadge } from '../customs/api-status-badge';
import { getCategoryBadgeColor, getTagBadgeColor } from '@/utils/help';
interface ApiGridProps {
    apis: ApiSchemaType[];

    getCategoryName: (categoryId: string) => string;
    getTagName: (tagId: string) => string;
}

export default function ApiGrid({
    apis,

    getCategoryName,
    getTagName,
}: ApiGridProps) {
    return (
        // <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
            {apis.map((api) => (
                <Card
                    key={api.id}
                    className="overflow-hidden flex flex-col h-full transition-all hover:shadow-lg hover:-translate-y-1"
                >
                    {/* Logo Header Section */}
                    <div className="w-full h-44 bg-gray-100 flex items-center justify-center overflow-hidden border-b">
                        {api.logoUrl ? (
                            <img
                                src={api.logoUrl}
                                alt={api.name}
                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                <FileCode className="w-12 h-12 text-gray-400" />
                            </div>
                        )}
                    </div>

                    <CardHeader className="p-4 pb-2">
                        <div className="flex items-center justify-between mb-1">
                            <h3 className="font-semibold text-lg truncate">
                                {api.name}
                            </h3>

                            <ApiStatusBadge status={api.state} disableHover />
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                            <Calendar className="h-3.5 w-3.5 mr-1" />
                            <span>Added {formatDate(api.submittedAt)}</span>
                        </div>
                    </CardHeader>

                    <CardContent className="p-4 pt-2 flex-grow min-h-[100px]">
                        <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                            {api.description && api.description.trim() !== ''
                                ? api.description
                                : 'No description'}
                        </p>

                        <div className="space-y-2 mt-auto">
                            {api.category && (
                                <div className="flex flex-wrap gap-1">
                                    <Badge
                                        variant="outline"
                                        // className="text-xs bg-blue-100 text-blue-800 py-10"
                                        className={getCategoryBadgeColor()}
                                    >
                                        Category:{' '}
                                        {getCategoryName(api.category)}
                                    </Badge>
                                </div>
                            )}

                            <div className="flex flex-wrap gap-1">
                                {api.tags && api.tags.length > 0 ? (
                                    <>
                                        {api.tags.slice(0, 3).map((tagId) => (
                                            <Badge
                                                key={tagId}
                                                variant="outline"
                                                // className="text-xs bg-gray-200"
                                                className={getTagBadgeColor()}
                                            >
                                                {getTagName(tagId)}
                                            </Badge>
                                        ))}
                                        {api.tags.length > 3 && (
                                            <Badge
                                                variant="outline"
                                                className="text-xs bg-gray-200"
                                            >
                                                +{api.tags.length - 3} more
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
                    </CardContent>

                    <CardFooter className="p-4 pt-0">
                        <Button asChild className="w-full">
                            <Link to={`/marketplace/${api.id}`}>
                                <FileCode className="h-4 w-4 mr-2" />
                                View Details
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </motion.div>
    );
}
