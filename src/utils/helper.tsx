// import { CheckCircle2, Clock, FileEdit, Info, XCircle } from 'lucide-react';
// import type { ReactNode } from 'react';

// // Define the normalized API status type
// export type ApiStatus =
//     | 'Published'
//     | 'Submitted'
//     | 'UnderReviewed'
//     | 'Draft'
//     | 'Rejected';

// // Define the status configuration map
// export const STATUS_MAP: Record<
//     ApiStatus,
//     {
//         icon: ReactNode;
//         background: string;
//         displayName: string;
//         textColor: string;
//         badgeVariant: 'default' | 'secondary' | 'destructive' | 'outline';
//     }
// > = {
//     Published: {
//         icon: <CheckCircle2 className="h-5 w-5 text-green-600" />,
//         background: 'bg-green-50 border-green-200',
//         displayName: 'Published',
//         textColor: 'text-green-800',
//         badgeVariant: 'default', // Green
//     },
//     Submitted: {
//         icon: <Clock className="h-5 w-5 text-blue-600" />,
//         background: 'bg-blue-50 border-blue-200',
//         displayName: 'Submitted',
//         textColor: 'text-blue-800',
//         badgeVariant: 'secondary', // Blue
//     },
//     UnderReviewed: {
//         icon: <Clock className="h-5 w-5 text-yellow-600" />,
//         background: 'bg-yellow-50 border-yellow-200',
//         displayName: 'Under Review',
//         textColor: 'text-yellow-800',
//         badgeVariant: 'secondary', // Would need custom styling for yellow
//     },
//     Draft: {
//         icon: <FileEdit className="h-5 w-5 text-gray-500" />,
//         background: 'bg-gray-50 border-gray-300',
//         displayName: 'Draft',
//         textColor: 'text-gray-800',
//         badgeVariant: 'outline', // Gray outline
//     },
//     Rejected: {
//         icon: <XCircle className="h-5 w-5 text-red-600" />,
//         background: 'bg-red-50 border-red-200',
//         displayName: 'Rejected',
//         textColor: 'text-red-800',
//         badgeVariant: 'destructive', // Red
//     },
// };

// // Default status for unknown values
// export const DEFAULT_STATUS = {
//     icon: <Info className="h-5 w-5 text-purple-600" />,
//     background: 'bg-purple-50 border-purple-200',
//     displayName: 'Unknown',
//     textColor: 'text-purple-800',
//     badgeVariant: 'outline' as const,
// };

// // Helper: Normalize any status string to a valid ApiStatus
// export function normalizeApiStatus(state: string): ApiStatus {
//     if (!state) return 'Draft';

//     const normalized = state.toLowerCase();

//     if (normalized === 'published') return 'Published';
//     if (normalized === 'submitted') return 'Submitted';
//     if (
//         [
//             'underreviewed',
//             'under_reviewed',
//             'under-reviewed',
//             'underreview',
//             'under review',
//         ].includes(normalized)
//     )
//         return 'UnderReviewed';
//     if (normalized === 'draft') return 'Draft';
//     if (['reject', 'rejected'].includes(normalized)) return 'Rejected';

//     // Default fallback
//     return 'Draft';
// }

// // Helper: Get the status configuration for a given state
// export function getApiStatus(state: string) {
//     const normalizedStatus = normalizeApiStatus(state);
//     return STATUS_MAP[normalizedStatus] || DEFAULT_STATUS;
// }

// // Helper: Get icon for a state
// export function getApiStatusIcon(state: string): ReactNode {
//     return getApiStatus(state).icon;
// }

// // Helper: Get background class for a state
// export function getApiStatusBackground(state: string): string {
//     return getApiStatus(state).background;
// }

// // Helper: Get display name for a state
// export function getApiStatusDisplayName(state: string): string {
//     return getApiStatus(state).displayName;
// }

// // Helper: Get combined classes (background + text color) for a state
// export function getApiStatusClasses(state: string): string {
//     const status = getApiStatus(state);
//     return `${status.background} ${status.textColor}`;
// }

// // Helper: Get badge variant for a state
// export function getApiStatusBadgeVariant(
//     state: string
// ): 'default' | 'secondary' | 'destructive' | 'outline' {
//     return getApiStatus(state).badgeVariant;
// }

// // For backward compatibility
// export const getStatusColor = getApiStatusClasses;
// export const getApiStatusColor = getApiStatusBackground;
