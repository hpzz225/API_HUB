import { AlertCircle, RefreshCw } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Button } from '../ui/button';

interface ErrorTierStateProps {
    onRefresh: () => void;
    error: string;
}
export const ErrorTierState = ({ error, onRefresh }: ErrorTierStateProps) => {
    return (
        <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription className="flex flex-col gap-2">
                <p>{error}</p>
                <Button
                    variant="outline"
                    size="sm"
                    className="w-fit border-red-300 text-red-600 hover:bg-red-50"
                    onClick={onRefresh}
                >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Try Again
                </Button>
            </AlertDescription>
        </Alert>
    );
};
