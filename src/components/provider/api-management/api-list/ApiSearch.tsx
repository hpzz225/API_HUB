import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface ApiSearchProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

export function ApiSearch({ searchQuery, setSearchQuery }: ApiSearchProps) {
    return (
        <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
                placeholder="Search APIs..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
    );
}
