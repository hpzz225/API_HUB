import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';

interface ApiSearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export default function ApiSearchBar({ value, onChange }: ApiSearchBarProps) {
    const handleClear = () => onChange('');

    return (
        <form
            onSubmit={(e) => e.preventDefault()}
            className="relative w-full max-w-md"
        >
            <Input
                type="text"
                placeholder="Search APIs by name or description..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="pr-16 h-10"
            />
            {value && (
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-8 top-0 h-10 w-10"
                    onClick={handleClear}
                >
                    <X className="h-4 w-4" />
                </Button>
            )}
            <Button
                type="submit"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-10 w-10"
            >
                <Search className="h-4 w-4" />
            </Button>
        </form>
    );
}
