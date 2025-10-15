// import { useState } from 'react';
// import { Button } from '@/components/ui/button';
// import { Play, Loader2 } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// interface AddDemoNodeButtonProps {
//     apiId: string;
// }

// export function AddDemoNodeButton({ apiId }: AddDemoNodeButtonProps) {
//     const [isLoading, setIsLoading] = useState(false);
//     const navigate = useNavigate();

//     const handleAddNodeDemo = () => {
//         setIsLoading(true);
//         navigate('/node-tiers', {
//             state: {
//                 nodeTierState: {
//                     activeTab: 'provider', // Chuyển sang tab Provider Tiers
//                     preSelectedApiId: apiId, // Truyền apiId để tự động chọn trong dialog (tùy chọn)
//                 },
//             },
//         });
//     };

//     return (
//         <Button
//             variant="outline"
//             onClick={handleAddNodeDemo}
//             disabled={isLoading}
//         >
//             {isLoading ? (
//                 <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//             ) : (
//                 <Play className="h-4 w-4 mr-2" />
//             )}
//             {isLoading ? 'Processing...' : 'Add Node Demo'}
//         </Button>
//     );
// }
