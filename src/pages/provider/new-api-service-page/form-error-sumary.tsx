import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { FieldValues, UseFormReturn } from 'react-hook-form';

interface FormErrorSummaryProps<T extends FieldValues> {
    form: UseFormReturn<T>;
}

export function FormErrorSummary<T extends FieldValues>({
    form,
}: FormErrorSummaryProps<T>) {
    const { formState } = form;
    const errorCount = Object.keys(formState.errors).length;

    if (errorCount === 0) return null;

    return (
        <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Validation Errors</AlertTitle>
            <AlertDescription>
                Please fix the {errorCount}{' '}
                {errorCount === 1 ? 'error' : 'errors'} in the form before
                proceeding.
            </AlertDescription>
        </Alert>
    );
}
