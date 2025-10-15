import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

import { AlertCircle, RefreshCw } from 'lucide-react';

interface ApiErrorStateProps {
    error: string | null;
    onRetry: () => void;
}

export default function ApiErrorState({ error, onRetry }: ApiErrorStateProps) {
    if (error) {
        toast({
            title: 'Error',
            description: error,
            variant: 'destructive',
        });
    }
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <AlertCircle className="h-16 w-16 text-red-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Something went wrong</h3>
            <p className="text-gray-500 mb-6 max-w-md">
                {error
                    ? error
                    : 'We encountered an error while loading the API marketplace. Please try again.'}
            </p>
            <Button onClick={onRetry}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
            </Button>
        </div>
    );
}
