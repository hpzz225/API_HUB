import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ApiDetailLoadingState = () => {
    const navigate = useNavigate();
    return (
        <div className="container mx-auto py-8 mt-20 space-y-6">
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
                    <ArrowLeft className="h-4 w-4 mr-1" />
                    Back
                </Button>
                <Skeleton className="h-8 w-40" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Skeleton className="h-[200px] w-full rounded-lg" />
                    <Skeleton className="h-[400px] w-full rounded-lg" />
                </div>
                <div className="space-y-6">
                    <Skeleton className="h-[150px] w-full rounded-lg" />
                    <Skeleton className="h-[200px] w-full rounded-lg" />
                </div>
            </div>
        </div>
    );
};
