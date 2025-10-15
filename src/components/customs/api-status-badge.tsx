import { formatApiStatus, getApiStatusStyles } from '@/utils/help';
import { Badge } from '../ui/badge';
import clsx from 'clsx';
import { ApiStatusType } from '@/validation/apiSchema';

interface ApiStatusBadgeProps {
    status: ApiStatusType;
    className?: string;
    disableHover?: boolean; // Prop mới để tắt hover
}

export const ApiStatusBadge = ({
    status,
    className,
    disableHover = false,
}: ApiStatusBadgeProps) => {
    const { bg, text, border, hoverBg, hoverText, hoverBorder } =
        getApiStatusStyles(status);

    const label = formatApiStatus(status);

    return (
        <Badge
            variant={'outline'}
            className={clsx(
                'inline-flex items-center px-2.5 py-0.5 text-xs font-medium capitalize border rounded-md',
                bg,
                text,
                border,
                !disableHover && [hoverBg, hoverText, hoverBorder], // Chỉ áp dụng hover nếu disableHover = false
                className
            )}
        >
            {label}
        </Badge>
    );
};
