// import { Button } from '@/components/ui/button';
// import { SearchX, RefreshCw } from 'lucide-react';

// interface ApiEmptyStateProps {
//     searchQuery: string;
//     onRefresh: () => void;
// }

// export default function ApiEmptyState({
//     searchQuery,
//     onRefresh,
// }: ApiEmptyStateProps) {
//     return (
//         <div className="flex flex-col items-center justify-center py-16 text-center">
//             <SearchX className="h-16 w-16 text-gray-300 mb-4" />
//             <h3 className="text-xl font-semibold mb-2">No APIs found</h3>
//             {searchQuery ? (
//                 <p className="text-gray-500 mb-6 max-w-md">
//                     We couldn't find any APIs matching "{searchQuery}". Try
//                     adjusting your search or filters.
//                 </p>
//             ) : (
//                 <p className="text-gray-500 mb-6 max-w-md">
//                     No APIs match your current filter criteria. Try adjusting
//                     your filters.
//                 </p>
//             )}
//             <div className="flex gap-3">
//                 <Button
//                     variant="outline"
//                     onClick={onRefresh} // Gọi hàm refresh từ prop
//                 >
//                     <RefreshCw className="h-4 w-4 mr-2" />
//                     Refresh
//                 </Button>
//             </div>
//         </div>
//     );
// }

import { Button } from '@/components/ui/button';
import { RefreshCw, Search, Filter } from 'lucide-react';

interface ApiEmptyStateProps {
    searchQuery: string;
    onRetry: () => void;
    hasFilterErrors?: boolean;
    onClearFilters?: () => void;
}

export default function ApiEmptyState({
    searchQuery,
    onRetry,

    hasFilterErrors = false,
    onClearFilters,
}: ApiEmptyStateProps) {
    return (
        <div className="text-center py-16 px-4">
            {hasFilterErrors ? (
                <>
                    <Filter className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">
                        Filter Data Issue
                    </h3>
                    <p className="text-gray-500 max-w-md mx-auto mb-6">
                        We're having trouble loading some filter data, but we're
                        still showing APIs. Some filtering options may be
                        limited.
                    </p>
                </>
            ) : searchQuery ? (
                <>
                    <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">
                        No APIs Found
                    </h3>
                    <p className="text-gray-500 max-w-md mx-auto mb-6">
                        We couldn't find any APIs matching "{searchQuery}". Try
                        adjusting your search or filters.
                    </p>
                </>
            ) : (
                <>
                    <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <RefreshCw className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                        No APIs Available
                    </h3>
                    <p className="text-gray-500 max-w-md mx-auto mb-6">
                        There are no APIs available at the moment. Check back
                        later or try refreshing.
                    </p>
                </>
            )}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={onRetry} variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Try Again
                </Button>
                {searchQuery && (
                    <Button onClick={onClearFilters}>Clear All Filters</Button>
                )}
            </div>
        </div>
    );
}
