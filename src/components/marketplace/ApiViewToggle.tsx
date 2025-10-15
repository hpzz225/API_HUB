import { Button } from '@/components/ui/button';
import { Grid2X2, List } from 'lucide-react';

interface ApiViewToggleProps {
    value: 'grid' | 'list';
    onChange: (value: 'grid' | 'list') => void;
}

export default function ApiViewToggle({ value, onChange }: ApiViewToggleProps) {
    return (
        <div className="flex items-center gap-2">
            <Button
                variant={value === 'grid' ? 'default' : 'outline'}
                size="icon"
                aria-label="Grid view"
                onClick={() => onChange('grid')}
            >
                <Grid2X2 className="h-4 w-4" />
            </Button>
            <Button
                variant={value === 'list' ? 'default' : 'outline'}
                size="icon"
                aria-label="List view"
                onClick={() => onChange('list')}
            >
                <List className="h-4 w-4" />
            </Button>
        </div>
    );
}

// 'use client';

// import { Button } from '@/components/ui/button';
// import { Grid, List } from 'lucide-react';
// import { cn } from '@/lib/utils';

// interface ViewModeToggleProps {
//     viewMode: string;
//     onViewModeChange: (mode: string) => void;
//     className?: string;
// }

// export function ApiViewToggle({
//     viewMode,
//     onViewModeChange,
//     className,
// }: ViewModeToggleProps) {
//     return (
//         <div className={cn('flex items-center gap-2', className)}>
//             <Button
//                 variant="outline"
//                 size="icon"
//                 onClick={() => onViewModeChange('grid')}
//                 className={viewMode === 'grid' ? 'bg-muted' : ''}
//                 aria-label="Grid view"
//             >
//                 <Grid className="h-4 w-4" />
//             </Button>
//             <Button
//                 variant="outline"
//                 size="icon"
//                 onClick={() => onViewModeChange('list')}
//                 className={viewMode === 'list' ? 'bg-muted' : ''}
//                 aria-label="List view"
//             >
//                 <List className="h-4 w-4" />
//             </Button>
//         </div>
//     );
// }
