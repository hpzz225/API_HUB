import { Loader2 } from 'lucide-react';

export function ApiLoading() {
    return (
        <div className="container mx-auto px-4 py-16 mt-20 flex flex-col items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Loading API details...</p>
        </div>
    );
}
