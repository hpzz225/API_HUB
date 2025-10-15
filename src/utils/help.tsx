import { ApiStatusType } from '@/validation/apiSchema';
import { NodeStatusType } from '@/validation/nodetierSchema';
import {
    CheckCircle2,
    Edit,
    Send,
    Clock,
    XCircle,
    PauseCircle,
    Trash,
    CheckCircle,
    AlertCircle,
} from 'lucide-react';

// Hàm lấy icon cho trạng thái
export function getApiStatusIcon(status: ApiStatusType) {
    switch (status) {
        case 'Published':
            return CheckCircle2;
        case 'Draft':
            return Edit;
        case 'Submitted':
            return Send;
        case 'UnderReviewed':
            return Clock;
        case 'Rejected':
            return XCircle;
        case 'Suspended':
            return PauseCircle;
        case 'Removed':
            return Trash;
        default:
            return null;
    }
}

// Hàm lấy lớp Tailwind CSS cho màu nền, văn bản, border, icon
export function getApiStatusStyles(status: ApiStatusType) {
    switch (status) {
        case 'Published':
            return {
                bg: 'bg-green-100',
                text: 'text-green-800',
                icon: 'text-green-600',
                border: 'border-green-200',
                hoverBg: 'hover:bg-green-200',
                hoverText: 'hover:text-green-900',
                hoverBorder: 'hover:border-green-300',
            };
        case 'Draft':
            return {
                bg: 'bg-gray-100',
                text: 'text-gray-800',
                icon: 'text-gray-600',
                border: 'border-gray-200',
                hoverBg: 'hover:bg-gray-200',
                hoverText: 'hover:text-gray-900',
                hoverBorder: 'hover:border-gray-300',
            };
        case 'Submitted':
            return {
                bg: 'bg-blue-100',
                text: 'text-blue-800',
                icon: 'text-blue-600',
                border: 'border-blue-200',
                hoverBg: 'hover:bg-blue-200',
                hoverText: 'hover:text-blue-900',
                hoverBorder: 'hover:border-blue-300',
            };
        case 'UnderReviewed':
            return {
                bg: 'bg-yellow-100',
                text: 'text-yellow-800',
                icon: 'text-yellow-600',
                border: 'border-yellow-200',
                hoverBg: 'hover:bg-yellow-200',
                hoverText: 'hover:text-yellow-900',
                hoverBorder: 'hover:border-yellow-300',
            };
        case 'Rejected':
            return {
                bg: 'bg-red-100',
                text: 'text-red-800',
                icon: 'text-red-600',
                border: 'border-red-200',
                hoverBg: 'hover:bg-red-200',
                hoverText: 'hover:text-red-900',
                hoverBorder: 'hover:border-red-300',
            };
        case 'Suspended':
            return {
                bg: 'bg-orange-100',
                text: 'text-orange-800',
                icon: 'text-orange-600',
                border: 'border-orange-200',
                hoverBg: 'hover:bg-orange-200',
                hoverText: 'hover:text-orange-900',
                hoverBorder: 'hover:border-orange-300',
            };
        case 'Removed':
            return {
                bg: 'bg-purple-100',
                text: 'text-purple-800',
                icon: 'text-purple-600',
                border: 'border-purple-200',
                hoverBg: 'hover:bg-purple-200',
                hoverText: 'hover:text-purple-900',
                hoverBorder: 'hover:border-purple-300',
            };
        default:
            return {
                bg: 'bg-gray-100',
                text: 'text-gray-800',
                icon: 'text-gray-600',
                border: 'border-gray-200',
                hoverBg: 'hover:bg-gray-200',
                hoverText: 'hover:text-gray-900',
                hoverBorder: 'hover:border-gray-300',
            };
    }
}

// Hàm định dạng văn bản trạng thái
export function formatApiStatus(status: ApiStatusType): string {
    switch (status) {
        case 'UnderReviewed':
            return 'Under Review';
        case 'Published':
            return 'Published';
        case 'Draft':
            return 'Draft';
        case 'Submitted':
            return 'Submitted';
        case 'Rejected':
            return 'Rejected';
        case 'Suspended':
            return 'Suspended';
        case 'Removed':
            return 'Removed';
        default:
            return status;
    }
}
// Hàm lấy class Tailwind CSS chung cho bg + border của Card
export function getApiStatusCardStyles(status: ApiStatusType) {
    switch (status) {
        case 'Published':
            return 'bg-green-50 border-green-200';
        case 'Draft':
            return 'bg-gray-50 border-gray-200';
        case 'Submitted':
            return 'bg-blue-50 border-blue-200';
        case 'UnderReviewed':
            return 'bg-yellow-50 border-yellow-200';
        case 'Rejected':
            return 'bg-red-50 border-red-200';
        case 'Suspended':
            return 'bg-orange-50 border-orange-200';
        case 'Removed':
            return 'bg-purple-50 border-purple-200';
        default:
            return 'bg-gray-50 border-gray-200';
    }
}

// Helper cho CATEGORY
export function getCategoryBadgeColor(): string {
    return 'bg-blue-100 text-blue-800 border-blue-200 px-2.5 py-0.5';
}

// Helper cho TAGS
export function getTagBadgeColor(): string {
    return 'bg-gray-200 text-gray-700 border-gray-300 px-2.5 py-0.5';
}
//node status
// utils/help.ts (hoặc tách riêng nếu muốn rõ ràng hơn)

export function getNodeStatusStyles(status: NodeStatusType) {
    switch (status.toLowerCase()) {
        case 'active':
            return {
                bg: 'bg-green-100',
                text: 'text-green-800',
                border: 'border-green-200',
                hoverBg: 'hover:bg-green-200',
                hoverText: 'hover:text-green-900',
                hoverBorder: 'hover:border-green-300',
                icon: CheckCircle,
                label: 'Active',
            };
        case 'inactive':
            return {
                bg: 'bg-gray-100',
                text: 'text-gray-800',
                border: 'border-gray-200',
                hoverBg: 'hover:bg-gray-200',
                hoverText: 'hover:text-gray-900',
                hoverBorder: 'hover:border-gray-300',
                icon: XCircle,
                label: 'Inactive',
            };
        default:
            return {
                bg: 'bg-gray-100',
                text: 'text-gray-800',
                border: 'border-gray-200',
                hoverBg: 'hover:bg-gray-200',
                hoverText: 'hover:text-gray-900',
                hoverBorder: 'hover:border-gray-300',
                icon: AlertCircle,
                label: status,
            };
    }
}
