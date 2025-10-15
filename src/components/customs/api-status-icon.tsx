import { getApiStatusIcon, getApiStatusStyles } from '@/utils/help';
import { ApiStatusType } from '@/validation/apiSchema';
import clsx from 'clsx';

interface ApiStatusIconProps {
    status: ApiStatusType;
    className?: string;
}

export const ApiStatusIcon = ({ status, className }: ApiStatusIconProps) => {
    const Icon = getApiStatusIcon(status);
    const { icon } = getApiStatusStyles(status); // Lấy màu text từ trạng thái

    if (!Icon) return null;

    return <Icon className={clsx('h-5 w-5', icon, className)} />;
};
