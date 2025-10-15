'use client';

import type { UseFormReturn } from 'react-hook-form';
import type { SubmitApiBodyType } from '@/validation/repositorySchema';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';

interface SubmitDialogProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    form: UseFormReturn<SubmitApiBodyType>;
    onSubmit: (data: SubmitApiBodyType) => void;
    isSubmitting: boolean;
}

export function SubmitDialog({
    isOpen,
    setIsOpen,
    form,
    onSubmit,
    isSubmitting,
}: SubmitDialogProps) {
    const onConfirmSubmit = async () => {
        const isValid = await form.trigger(); // Kiểm tra xác thực form
        if (!isValid) {
            toast({
                title: 'Form Validation Error',
                description:
                    'Please fix the errors in the form before submitting. Check the tabs with warning icons.',
                variant: 'destructive',
            });
            setIsOpen(false); // Đóng dialog nếu form không hợp lệ
            return;
        }
        form.handleSubmit(onSubmit)(); // Gọi onSubmit nếu form hợp lệ
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Submit API Service</DialogTitle>
                    <DialogDescription>
                        Are you sure you want to submit this API service for
                        review? Once submitted, it cannot be edited until
                        reviewed.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                    <div className="border rounded-md p-3 bg-muted/30">
                        <p className="font-medium">{form.getValues('name')}</p>
                        <p className="text-sm text-muted-foreground mt-1">
                            {form.getValues('description')}
                        </p>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => setIsOpen(false)}>
                        Cancel
                    </Button>
                    <Button onClick={onConfirmSubmit} disabled={isSubmitting}>
                        {isSubmitting && (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        )}
                        Submit API
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
