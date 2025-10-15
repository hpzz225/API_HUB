import { PlayCircle, Terminal, ExternalLink, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface TryApiButtonProps {
    subdomains: string[];
    handleTryApi: (subdomain: string) => void;
    className?: string;
    variant?: 'default' | 'outline' | 'secondary';
    size?: 'default' | 'sm' | 'lg';
}

export function TryApiButton({
    subdomains,
    handleTryApi,
    className,
    variant = 'outline',
    size = 'default',
}: TryApiButtonProps) {
    if (!subdomains || subdomains.length === 0) return null;

    if (subdomains.length > 1) {
        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant={variant} size={size} className={className}>
                        <PlayCircle className="h-4 w-4 mr-2" />
                        Try API
                        <ChevronDown className="h-4 w-4 ml-2" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-[200px]">
                    {subdomains.map((subdomain, index) => (
                        <DropdownMenuItem
                            key={index}
                            onClick={() => handleTryApi(subdomain)}
                            className="cursor-pointer flex items-center justify-between"
                        >
                            <div className="flex items-center">
                                <Terminal className="h-4 w-4 mr-2" />
                                <span>Endpoint {index + 1}</span>
                            </div>
                            <ExternalLink className="h-3 w-3 ml-2 text-muted-foreground" />
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        );
    }

    return (
        <Button
            variant={variant}
            size={size}
            className={className}
            onClick={() => handleTryApi(subdomains[0])}
        >
            <PlayCircle className="h-4 w-4 mr-2" />
            Try API
        </Button>
    );
}
