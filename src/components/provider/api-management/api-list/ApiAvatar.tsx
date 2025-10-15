import { Avatar } from '@/components/ui/avatar';

interface ApiItem {
    id: string;
    name: string;
    logoUrl?: string;
}

export function ApiAvatar({ api }: { api: ApiItem }) {
    const isGridView = !api.id.includes('table-view');

    return (
        <Avatar
            className={`${
                isGridView ? 'h-12 w-12' : 'h-9 w-9'
            } rounded-md border`}
        >
            {api.logoUrl ? (
                <img
                    src={api.logoUrl || '/placeholder.svg'}
                    alt={`${api.name} logo`}
                    className="object-cover"
                />
            ) : (
                <div className="bg-primary/10 h-full w-full flex items-center justify-center text-primary font-medium">
                    {api.name.substring(0, 2).toUpperCase()}
                </div>
            )}
        </Avatar>
    );
}
