import { Loader2 } from 'lucide-react';

export function LoadingState() {
    return (
        <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
                <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
                <h3 className="text-lg font-medium">Loading API data...</h3>
                <p className="text-muted-foreground mt-2">
                    Please wait while we fetch your API details
                </p>
            </div>
        </div>
    );
}
