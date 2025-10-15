import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Edit,
    Trash2,
    Pin,
    PinOff,
    Send,
    Eye,
    EyeOff,
    Calendar,
} from 'lucide-react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';
import { NewsItemSchemaType } from '@/validation/newSchema';

interface NewsItemProps {
    news: NewsItemSchemaType;
    onEdit: () => void;
    onDelete: () => void;
    onPublish: () => void;
    onTogglePin: () => void;
    onToggleVisibility: () => void;
}

export function NewsItem({
    news,
    onEdit,
    onDelete,
    onPublish,
    onTogglePin,
    onToggleVisibility,
}: NewsItemProps) {
    // Format the date to be more readable
    const formatDate = (dateString: string) => {
        if (!dateString) return 'Not published';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    // Extract a preview from the content (strip HTML tags)
    const getContentPreview = (content: string) => {
        const strippedContent = content.replace(/<[^>]*>?/gm, '');
        return strippedContent;
    };

    return (
        <Card className="group h-[300px] flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg border border-border/40 hover:border-primary/30">
            {/* Image with overlay gradient */}
            <div className="relative h-[180px] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                <img
                    src={
                        news.thumbnailUrl ||
                        '/placeholder.svg?height=400&width=600'
                    }
                    alt={news.header}
                    className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                />

                {/* Status badges */}
                <div className="absolute top-2 right-2 flex gap-1.5 z-20">
                    {news.pinned && (
                        <Badge
                            variant="secondary"
                            className="bg-primary text-primary-foreground text-xs"
                        >
                            <Pin className="h-3 w-3 mr-1" /> Pinned
                        </Badge>
                    )}
                    <Badge
                        variant={
                            news.state === 'Published' ? 'default' : 'secondary'
                        }
                        className={cn(
                            'text-xs',
                            news.state === 'Published'
                                ? 'bg-green-600 text-white'
                                : 'bg-blue-100 text-blue-800'
                        )}
                    >
                        {news.state}
                    </Badge>
                </div>
            </div>

            {/* Content area */}
            <CardContent className="flex-1 p-3">
                {/* Date with icon */}
                <div className="flex items-center text-muted-foreground mb-1.5">
                    <Calendar className="mr-1.5 h-3.5 w-3.5" />
                    <span className="text-xs font-medium">
                        {news.state === 'Published'
                            ? formatDate(news.publishAt)
                            : 'Scheduled for ' + formatDate(news.publishAt)}
                    </span>
                </div>

                {/* Title with hover effect */}
                <h3 className="font-semibold text-sm leading-tight mb-1.5 line-clamp-2 group-hover:text-primary transition-colors duration-200">
                    {news.header}
                </h3>

                {/* Content preview */}
                <p className="text-xs text-muted-foreground line-clamp-2">
                    {getContentPreview(news.content)}
                </p>
            </CardContent>

            {/* Action buttons */}
            <CardFooter className="p-2 border-t flex justify-between items-center">
                <div className="flex gap-1">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onEdit}
                        disabled={news.state === 'Published'}
                        className="h-8 px-2 text-xs"
                    >
                        <Edit className="h-3.5 w-3.5 mr-1.5" /> Edit
                    </Button>

                    {news.state === 'Scheduled' && (
                        <Button
                            variant="default"
                            size="sm"
                            onClick={onPublish}
                            className="h-8 px-2 text-xs bg-green-600 hover:bg-green-700"
                        >
                            <Send className="h-3.5 w-3.5 mr-1.5" /> Publish
                        </Button>
                    )}
                </div>

                <div className="flex gap-1">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onTogglePin}
                        title={news.pinned ? 'Unpin' : 'Pin'}
                        className="h-8 w-8"
                    >
                        {news.pinned ? (
                            <PinOff className="h-3.5 w-3.5" />
                        ) : (
                            <Pin className="h-3.5 w-3.5" />
                        )}
                    </Button>

                    {news.state === 'Published' || news.state === 'Hide' ? (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onToggleVisibility}
                            title={news.state === 'Hide' ? 'Unhide' : 'Hide'}
                            className="h-8 w-8"
                        >
                            {news.state === 'Hide' ? (
                                <Eye className="h-3.5 w-3.5" />
                            ) : (
                                <EyeOff className="h-3.5 w-3.5" />
                            )}
                        </Button>
                    ) : null}

                    {news.state === 'Scheduled' && (
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                                    title="Delete"
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>
                                        Are you sure?
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will
                                        permanently delete the news item.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>
                                        Cancel
                                    </AlertDialogCancel>
                                    <AlertDialogAction
                                        onClick={onDelete}
                                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                        Delete
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    )}
                </div>
            </CardFooter>
        </Card>
    );
}
