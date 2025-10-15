import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ApiErrorStateProps {
    error: string | null;
    retry: () => void;
}

export const ApiErrorState = ({ error, retry }: ApiErrorStateProps) => {
    return (
        <div className="flex flex-col items-center justify-center h-64 bg-red-50 rounded-lg border border-red-200 p-6">
            <div className="text-center">
                <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
                <p className="text-lg font-medium text-red-800 mb-2">{error}</p>
                <p className="text-sm text-red-600 mb-4">
                    There was a problem connecting to the server. Please check
                    your connection and try again.
                </p>
                <Button
                    variant="outline"
                    onClick={() => retry()}
                    className="border-red-300 text-red-700 hover:bg-red-50"
                >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Retry
                </Button>
            </div>
        </div>
    );
};
