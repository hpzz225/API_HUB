import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Clock, CheckCircle } from 'lucide-react';
import { getExpirationStatus } from '@/lib/utils';

interface ExpirationBadgeProps {
    outdateAt: string;
    showIcon?: boolean;
    size?: 'sm' | 'default';
    disableHover?: boolean; // Thêm prop disableHover
}

export function ExpirationBadge({
    outdateAt,
    showIcon = true,
    size = 'default',
    disableHover = false,
}: ExpirationBadgeProps) {
    const { status, message } = getExpirationStatus(outdateAt);

    const getVariantAndIcon = () => {
        switch (status) {
            case 'expired':
                return {
                    variant: 'outline' as const,
                    icon: AlertTriangle,
                    className: 'bg-red-100 text-red-800 border-red-200',
                };
            case 'near-expiration':
                return {
                    variant: 'outline' as const,
                    icon: Clock,
                    className: 'bg-amber-100 text-amber-800 border-amber-200',
                };
            default:
                return {
                    variant: 'outline' as const,
                    icon: CheckCircle,
                    className: 'bg-green-100 text-green-800 border-green-200',
                };
        }
    };

    const { variant, icon: Icon, className } = getVariantAndIcon();

    return (
        <Badge
            variant={variant}
            className={`${className} ${
                size === 'sm' ? 'text-xs px-2 py-0.5' : ''
            } ${
                disableHover
                    ? 'hover:bg-transparent hover:text-inherit hover:border-inherit'
                    : ''
            }`}
        >
            {showIcon && (
                <Icon
                    className={`${size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} mr-1`}
                />
            )}
            {message}
        </Badge>
    );
}
