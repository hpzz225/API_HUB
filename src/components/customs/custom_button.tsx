import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CustomButtonProps {
    children: React.ReactNode;
    disabled?: boolean;
    isLoading?: boolean;
    loadingTime?: number;
    className?: string;
    asChild?: boolean;
    variant?:
        | 'default'
        | 'destructive'
        | 'outline'
        | 'secondary'
        | 'ghost'
        | 'link';
}

const CustomButton = ({
    children,
    disabled,
    isLoading = false,
    loadingTime = 0,
    className,
    asChild = false,
    variant = 'default',
}: CustomButtonProps) => {
    const [internalLoading, setInternalLoading] = useState(false);

    useEffect(() => {
        if (isLoading) {
            setInternalLoading(true);
            const timer = setTimeout(
                () => setInternalLoading(false),
                loadingTime
            );
            return () => clearTimeout(timer);
        }
    }, [isLoading, loadingTime]);

    return (
        <Button
            disabled={internalLoading || disabled}
            type="submit"
            variant={variant}
            size="sm"
            className={cn(className)}
            asChild={asChild}
        >
            {internalLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
                children
            )}
        </Button>
    );
};

export default CustomButton;
