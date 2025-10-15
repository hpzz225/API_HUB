import { Server } from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface QuickActionsCardProps {
    handleInstallClick: () => void;
    renderTryApiButton: (
        className?: string,
        variant?: 'default' | 'outline' | 'secondary',
        size?: 'default' | 'sm' | 'lg'
    ) => JSX.Element | null;
    subdomains: string[];
}

export function QuickActionsCard({
    handleInstallClick,
    renderTryApiButton,
    subdomains,
}: QuickActionsCardProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                    Common operations for this API
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={handleInstallClick}
                >
                    <Server className="h-4 w-4 mr-2" />
                    Install API
                </Button>
                {subdomains &&
                    subdomains.length > 0 &&
                    renderTryApiButton('w-full justify-start')}
            </CardContent>
        </Card>
    );
}
