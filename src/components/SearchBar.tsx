import type React from 'react';

import { useState } from 'react';
import { Search, Grid, List, ChevronDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface SearchBarProps {
    viewOption: 'grid' | 'list';
    onViewChange: (view: 'grid' | 'list') => void;
}

export default function SearchBar({
    viewOption,
    onViewChange,
}: SearchBarProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('Alphabet');

    const handleSortChange = (option: string) => {
        setSortOption(option);
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim() === '') return;
        console.log('Searching for:', searchTerm);
        // Add your search functionality here
    };

    return (
        <div className="bg-background border-b w-full py-5">
            <div className="container flex flex-col justify-between gap-4 items-start md:flex-row md:items-center mx-auto px-4">
                {/* Search Input */}
                <form
                    onSubmit={handleSearch}
                    className="flex-1 w-full max-w-md md:w-auto relative"
                >
                    <Input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pr-10"
                    />
                    <Button
                        type="submit"
                        size="icon"
                        variant="ghost"
                        className="h-full absolute right-0 top-0"
                    >
                        <Search className="h-4 w-4" />
                    </Button>
                </form>

                {/* Sort and View Options */}
                <div className="flex justify-between w-full gap-4 items-center md:justify-end md:w-auto">
                    <div className="flex gap-2 items-center">
                        <span className="text-muted-foreground text-sm">
                            Sort By
                        </span>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="outline"
                                    className="justify-between w-36"
                                >
                                    {sortOption}
                                    <ChevronDown className="h-4 w-4 ml-2" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem
                                    onClick={() => handleSortChange('Alphabet')}
                                >
                                    Alphabet
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => handleSortChange('Featured')}
                                >
                                    Featured
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => handleSortChange('Latest')}
                                >
                                    Latest
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    {/* View Options */}
                    <div className="flex gap-2 items-center">
                        <span className="text-muted-foreground text-sm">
                            View
                        </span>
                        <div className="flex border rounded-md overflow-hidden">
                            <Button
                                onClick={() => onViewChange('grid')}
                                variant="ghost"
                                size="icon"
                                className={cn(
                                    'rounded-none h-9 w-9',
                                    viewOption === 'grid' && 'bg-muted'
                                )}
                            >
                                <Grid className="h-4 w-4" />
                            </Button>
                            <Button
                                onClick={() => onViewChange('list')}
                                variant="ghost"
                                size="icon"
                                className={cn(
                                    'rounded-none h-9 w-9',
                                    viewOption === 'list' && 'bg-muted'
                                )}
                            >
                                <List className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
