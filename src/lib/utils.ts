import { clsx, type ClassValue } from 'clsx';

import { twMerge } from 'tailwind-merge';

import { toast } from '@/hooks/use-toast';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

// export const handleErrorApi = (error: unknown, duration: number = 2000) => {
//     const err = error as {
//         status?: number;
//         payload?: { message?: string; errors?: Record<string, string[]> };
//     };

//     let description = 'An error occurred';
//     console.log(err.payload?.errors);
//     if (err?.payload) {
//         if (err.payload.errors && Object.keys(err.payload.errors).length > 0) {
//             // Xử lý lỗi 400 với chi tiết từ 'errors'
//             description = Object.entries(err.payload.errors)
//                 .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
//                 .join('; ');
//         } else if (err.payload.message) {
//             // Xử lý lỗi 500 hoặc các lỗi khác có 'message'
//             description = err.payload.message;
//         }
//     } else if (error instanceof Error) {
//         // Trường hợp lỗi không phải HttpError
//         description = error.message;
//     }

//     toast({
//         title: 'Error',
//         description,
//         variant: 'destructive',
//         duration,
//     });
// };
const isProduction = import.meta.env.MODE === 'production';
export const handleErrorApi = (error: unknown, duration: number = 4000) => {
    const err = error as {
        status?: number;
        payload?: { message?: string; errors?: Record<string, string[]> };
    };
    let description = 'Something went wrong. Please try again later.';
    let title = 'Error';
    let variant: 'destructive' | 'default' = 'destructive';
    // Phân biệt lỗi dựa trên status và payload
    if (
        err?.status === 400 &&
        err.payload?.errors &&
        Object.keys(err.payload.errors).length > 0
    ) {
        // Xử lý Lỗi Bad Request: Hiển thị chi tiết lỗi
        title = 'Invalid Input';
        variant = 'default'; // Ít nghiêm trọng hơn
        description = Object.entries(err.payload.errors)
            .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
            .join('; ');
        duration = 5000; // Tăng thời gian cho lỗi chi tiết
    } else if (err?.payload?.message) {
        description = err.payload.message;
    } else if (error instanceof Error) {
        // Lỗi thông thường
        description = error.message;
    }
    const isProduction = import.meta.env.MODE === 'production';
    if (isProduction) {
        // Ví dụ: Sentry
        // import * as Sentry from '@sentry/react';
        // Sentry.captureException(error);
        log('Error details:', err.payload?.errors || error);
    } else {
        console.log('Error details:', err.payload?.errors || error);
    }

    toast({
        title,
        description,
        variant,
        duration,
    });
};

// log debug
export const log = (...args: unknown[]) => {
    if (!isProduction) console.log(...args);
};

// log error
export const logError = (...args: unknown[]) => {
    if (!isProduction) console.error(...args);
};

export const calculateExpiryDays = (outdateAt: string): number => {
    const expiryDate = new Date(outdateAt);
    const today = new Date();
    const diffTime = expiryDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const getExpiryColor = (days: number) => {
    if (days <= 7) return 'text-red-600';
    if (days <= 30) return 'text-yellow-600';
    return 'text-green-600';
};
import { differenceInDays, parseISO, isValid, format } from 'date-fns';

export function calculateDaysUntilExpiration(outdateAt: string): number | null {
    try {
        const expirationDate = parseISO(outdateAt);
        if (!isValid(expirationDate)) {
            return null;
        }

        const today = new Date();
        const daysUntil = differenceInDays(expirationDate, today);
        return daysUntil;
    } catch (error) {
        console.error('Error calculating days until expiration:', error);
        return null;
    }
}

export function isNodeNearExpiration(
    outdateAt: string,
    warningDays = 7
): boolean {
    const daysUntil = calculateDaysUntilExpiration(outdateAt);
    if (daysUntil === null) return false;

    return daysUntil <= warningDays && daysUntil >= 0;
}

export function isNodeExpired(outdateAt: string): boolean {
    const daysUntil = calculateDaysUntilExpiration(outdateAt);
    if (daysUntil === null) return false;

    return daysUntil < 0;
}

export function getExpirationStatus(outdateAt: string): {
    status: 'expired' | 'near-expiration' | 'active';
    daysUntil: number | null;
    message: string;
} {
    const daysUntil = calculateDaysUntilExpiration(outdateAt);

    if (daysUntil === null) {
        return {
            status: 'active',
            daysUntil: null,
            message: 'No expiration date',
        };
    }

    if (daysUntil < 0) {
        return {
            status: 'expired',
            daysUntil,
            message: `Expired ${Math.abs(daysUntil)} day${
                Math.abs(daysUntil) !== 1 ? 's' : ''
            } ago`,
        };
    }

    if (daysUntil <= 7) {
        return {
            status: 'near-expiration',
            daysUntil,
            message:
                daysUntil === 0
                    ? 'Expires today'
                    : `Expires in ${daysUntil} day${
                          daysUntil !== 1 ? 's' : ''
                      }`,
        };
    }

    return {
        status: 'active',
        daysUntil,
        message: `Expires in ${daysUntil} day${daysUntil !== 1 ? 's' : ''}`,
    };
}

export const getNodeStateColor = (state: string) => {
    switch (state.toLowerCase()) {
        case 'active':
            return 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200';
        case 'pending':
            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'inactive':
            return 'bg-red-100 text-red-800 border-red-200';
        default:
            return 'bg-gray-100 text-gray-800 border-gray-200';
    }
};
export const getApiStatusColor = (state: string) => {
    switch (state.toLowerCase()) {
        case 'published':
            return 'bg-green-100 text-green-800 border-green-200';
        case 'submitted':
            return 'bg-blue-100 text-blue-800 border-blue-200';
        case 'pending':
            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'draft':
            return 'bg-gray-100 text-gray-800 border-gray-200';
        case 'rejected':
            return 'bg-red-100 text-red-800 border-red-200';
        default:
            return 'bg-gray-100 text-gray-800 border-gray-200';
    }
};

export const formatDate = (dateString: string) =>
    format(new Date(dateString), 'dd/M/yyyy');

export const formatDateTime = (dateString: string) =>
    format(new Date(dateString), 'dd/M/yyyy HH:mm');
export const getDaysRemaining = (outdateAt: string) => {
    const today = new Date();
    const expiration = new Date(outdateAt);
    const diffTime = expiration.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

export const getUsageColorClass = (percentage: number) => {
    if (percentage >= 80) return 'text-red-600';
    if (percentage >= 60) return 'text-amber-600';
    return 'text-green-600';
};

export const formatPrice = (price: number) => {
    return (
        new Intl.NumberFormat('vi-VN', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(price) + ' VND'
    );
};

export const parseResourceValue = (value: string): number => {
    try {
        if (!value) return 0;

        // Handle CPU
        if (value.endsWith('m')) {
            return Number.parseFloat(value.slice(0, -1)); // millicores
        } else if (/^\d+(\.\d+)?$/.test(value)) {
            // Integer/decimal (e.g., "2" = 2 cores = 2000 millicores)
            return Number.parseFloat(value) * 1000; // Convert cores to millicores
        }

        // Handle memory
        if (value.endsWith('Mi')) {
            return Number.parseFloat(value.slice(0, -2)); // MiB
        } else if (value.endsWith('Gi')) {
            return Number.parseFloat(value.slice(0, -2)) * 1024; // GiB -> MiB
        } else if (value.endsWith('Ki')) {
            return Number.parseFloat(value.slice(0, -2)) / 1024; // KiB -> MiB
        } else if (value.endsWith('Ti')) {
            return Number.parseFloat(value.slice(0, -2)) * 1024 * 1024; // TiB -> MiB
        }

        // Pods or integer
        return Number.parseFloat(value);
    } catch (error) {
        console.warn(`Invalid resource value: ${value}`, error);
        return 0;
    }
};
