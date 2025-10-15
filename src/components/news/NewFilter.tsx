import { ChevronDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface FilterOption {
    value: string;
    label: string;
}

interface NewsFiltersProps {
    categories: FilterOption[];
    sources: FilterOption[];
    selectedCategory: string;
    selectedSource: string;
    onCategoryChange: (category: string) => void;
    onSourceChange: (source: string) => void;
}

export function NewsFilters({
    categories,
    sources,
    selectedCategory,
    selectedSource,
    onCategoryChange,
    onSourceChange,
}: NewsFiltersProps) {
    // Get the label for the selected category
    const getCategoryLabel = () => {
        const category = categories.find((c) => c.value === selectedCategory);
        return category ? category.label : 'All Categories';
    };

    // Get the label for the selected source
    const getSourceLabel = () => {
        const source = sources.find((s) => s.value === selectedSource);
        return source ? source.label : 'All Sources';
    };

    return (
        <div className="flex flex-col sm:flex-row gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        className="w-full sm:w-auto justify-between"
                    >
                        {getCategoryLabel()}
                        <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[200px]">
                    <DropdownMenuGroup>
                        {categories.map((category) => (
                            <DropdownMenuItem
                                key={category.value}
                                className={
                                    selectedCategory === category.value
                                        ? 'bg-accent'
                                        : ''
                                }
                                onClick={() => onCategoryChange(category.value)}
                            >
                                {category.label}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        className="w-full sm:w-auto justify-between"
                    >
                        {getSourceLabel()}
                        <ChevronDown className="ml-2 h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[200px]">
                    <DropdownMenuGroup>
                        {sources.map((source) => (
                            <DropdownMenuItem
                                key={source.value}
                                className={
                                    selectedSource === source.value
                                        ? 'bg-accent'
                                        : ''
                                }
                                onClick={() => onSourceChange(source.value)}
                            >
                                {source.label}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
