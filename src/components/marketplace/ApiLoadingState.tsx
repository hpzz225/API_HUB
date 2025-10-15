import { Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ApiLoadingState() {
    return (
        <div>
            <div className="flex items-center justify-center mb-8">
                <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="border rounded-lg p-4 space-y-3">
                        <div className="flex items-start justify-between">
                            <Skeleton className="h-10 w-10 rounded-md" />
                            <Skeleton className="h-6 w-16 rounded-full" />
                        </div>
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                        </div>
                        <div className="flex gap-2">
                            <Skeleton className="h-4 w-12 rounded-full" />
                            <Skeleton className="h-4 w-12 rounded-full" />
                        </div>
                        <div className="flex gap-2 pt-2">
                            <Skeleton className="h-9 w-full rounded-md" />
                            <Skeleton className="h-9 w-full rounded-md" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
