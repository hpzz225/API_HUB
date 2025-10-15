// import { LoadingSpinner } from '@/components/customs/loading-spinner';
// import { Button } from '@/components/ui/button';

// import { AlertTriangle, PlusCircle, RefreshCw } from 'lucide-react';
// import { Link } from 'react-router-dom';
// interface NodesEmptyStateProps {
//     errorMessage?: string;
//     onRetry?: () => void;
//     disabled?: boolean;
//     loading?: boolean;
// }
// export const NodeErrorState = ({
//     errorMessage,
//     onRetry,
//     disabled = false,
//     loading,
// }: NodesEmptyStateProps) => {
//     if (loading) {
//         return (
//             <div className="flex items-center justify-center py-16">
//                 <LoadingSpinner className="w-10 h-10 text-amber-500" />
//             </div>
//         );
//     }

//     return (
//         <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
//             <AlertTriangle className="h-12 w-12 text-amber-500 mb-4" />
//             <h3 className="text-lg font-medium mb-2">Error Loading Nodes</h3>
//             <p className="text-gray-500 mb-6">
//                 {errorMessage || 'Failed to load nodes'}
//             </p>
//             <div className="flex gap-4">
//                 <Button
//                     variant="outline"
//                     onClick={onRetry}
//                     disabled={disabled}
//                     className="flex items-center"
//                 >
//                     <RefreshCw className="h-4 w-4 mr-2" />
//                     Retry
//                 </Button>

//                 <Link to="/node-tiers">
//                     <Button className="flex items-center" disabled={disabled}>
//                         <PlusCircle className="h-4 w-4 mr-2" />
//                         Create Node
//                     </Button>
//                 </Link>
//             </div>
//         </div>
//     );
// };
