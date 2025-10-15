'use client';

import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';

type ErrorMessageProps = {
    title?: string;
    message: string;
    onRetry?: () => void;
};

export function ErrorMessage({
    title = 'Error',
    message,
    onRetry,
}: ErrorMessageProps) {
    return (
        <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>{title}</AlertTitle>
            <AlertDescription className="flex flex-col gap-2">
                <p>{message}</p>
                {onRetry && (
                    <Button
                        variant="outline"
                        size="sm"
                        className="w-fit border-red-300 text-red-600 hover:bg-red-50"
                        onClick={onRetry}
                    >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Try Again
                    </Button>
                )}
            </AlertDescription>
        </Alert>
    );
}
