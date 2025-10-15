import { Server } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ApiActionsProps {
    handleInstallClick: () => void;
    renderTryApiButton: (
        className?: string,
        variant?: 'default' | 'outline' | 'secondary',
        size?: 'default' | 'sm' | 'lg'
    ) => JSX.Element | null;
}

export function ApiActions({
    handleInstallClick,
    renderTryApiButton,
}: ApiActionsProps) {
    return (
        <div className="mb-6 flex flex-wrap gap-4">
            <Button
                size="lg"
                className="w-full sm:w-auto"
                onClick={handleInstallClick}
            >
                <Server className="h-4 w-4 mr-2" />
                Install API
            </Button>
            {renderTryApiButton('w-full sm:w-auto', 'secondary', 'lg')}
        </div>
    );
}
