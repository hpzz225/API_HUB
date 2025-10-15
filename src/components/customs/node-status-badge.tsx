import { Badge } from '../ui/badge';
import { getNodeStatusStyles } from '@/utils/help';
import { NodeStatusType } from '@/validation/nodetierSchema';
import clsx from 'clsx';

interface NodeStatusBadgeProps {
    status: NodeStatusType;
    className?: string;
    disableHover?: boolean;
    withIcon?: boolean;
}

export const NodeStatusBadge = ({
    status,
    className,
    disableHover = false,
    withIcon = true,
}: NodeStatusBadgeProps) => {
    const {
        bg,
        text,
        border,
        hoverBg,
        hoverText,
        hoverBorder,
        icon: Icon,
        label,
    } = getNodeStatusStyles(status);

    return (
        <Badge
            variant="outline"
            className={clsx(
                'inline-flex items-center px-2.5 py-0.5 text-xs font-medium capitalize border rounded-md',
                bg,
                text,
                border,
                !disableHover && [hoverBg, hoverText, hoverBorder],
                className
            )}
        >
            {withIcon && Icon && <Icon className="w-4 h-4 mr-1" />}
            {label}
        </Badge>
    );
};
