// import { Button } from '@/components/ui/button';
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardHeader,
//     CardTitle,
// } from '@/components/ui/card';
// import { LogOut, RefreshCw, Loader2, Search, Lock, Globe } from 'lucide-react';
// import { Input } from '@/components/ui/input';
// import { useState } from 'react';
// import type { RepositoryType } from '@/validation/repositorySchema';
// import {
//     Tooltip,
//     TooltipContent,
//     TooltipProvider,
//     TooltipTrigger,
// } from '@/components/ui/tooltip';

// interface RepositoryListProps {
//     authState: {
//         loading: boolean;
//         error: string | null;
//         token: string | null;
//     };
//     repos: RepositoryType[];
//     selectedRepo: RepositoryType | null;
//     setSelectedRepo: (repo: RepositoryType) => void;
//     handleDisconnect: () => void;
//     fetchRepositories: () => void;
// }

// export default function RepositoryList({
//     authState,
//     repos,
//     selectedRepo,
//     setSelectedRepo,
//     handleDisconnect,
//     fetchRepositories,
// }: RepositoryListProps) {
//     const [searchQuery, setSearchQuery] = useState('');

//     const filteredRepos = repos.filter((repo) =>
//         repo.name.toLowerCase().includes(searchQuery.toLowerCase())
//     );

//     return (
//         <Card className="h-full flex flex-col">
//             <CardHeader className="pb-3">
//                 <div className="flex justify-between items-center">
//                     <div>
//                         <CardTitle>GitHub Repositories</CardTitle>
//                         <CardDescription>
//                             Select a repository to use for your API service
//                         </CardDescription>
//                     </div>
//                     <TooltipProvider>
//                         <Tooltip>
//                             <TooltipTrigger asChild>
//                                 <Button
//                                     variant="ghost"
//                                     size="icon"
//                                     onClick={handleDisconnect}
//                                     className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
//                                 >
//                                     <LogOut className="h-5 w-5" />
//                                 </Button>
//                             </TooltipTrigger>
//                             <TooltipContent>
//                                 <p>Disconnect from GitHub</p>
//                             </TooltipContent>
//                         </Tooltip>
//                     </TooltipProvider>
//                 </div>
//             </CardHeader>
//             <CardContent className="space-y-4 flex-1 overflow-hidden flex flex-col">
//                 <div className="relative">
//                     <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
//                     <Input
//                         type="text"
//                         placeholder="Search repositories..."
//                         className="pl-8"
//                         value={searchQuery}
//                         onChange={(e) => setSearchQuery(e.target.value)}
//                     />
//                 </div>

//                 {authState.loading ? (
//                     <div className="flex items-center justify-center flex-1">
//                         <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
//                     </div>
//                 ) : (
//                     <div className="overflow-y-auto flex-1 pr-1">
//                         {filteredRepos.length > 0 ? (
//                             <ul className="space-y-2">
//                                 {filteredRepos.map((repo) => (
//                                     <li key={repo.id}>
//                                         <Button
//                                             variant={
//                                                 selectedRepo?.id === repo.id
//                                                     ? 'default'
//                                                     : 'outline'
//                                             }
//                                             className={`w-full justify-start text-left h-auto py-3 ${
//                                                 selectedRepo?.id === repo.id
//                                                     ? 'bg-primary text-primary-foreground'
//                                                     : ''
//                                             }`}
//                                             onClick={() =>
//                                                 setSelectedRepo(repo)
//                                             }
//                                         >
//                                             <div className="flex flex-col items-start w-full">
//                                                 <div className="flex items-center justify-between w-full">
//                                                     <span className="font-medium truncate max-w-[70%]">
//                                                         {repo.name}
//                                                     </span>
//                                                     <div className="flex items-center">
//                                                         {repo.private ? (
//                                                             <div className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
//                                                                 <Lock className="h-3 w-3" />
//                                                                 <span>
//                                                                     Private
//                                                                 </span>
//                                                             </div>
//                                                         ) : (
//                                                             <div className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
//                                                                 <Globe className="h-3 w-3" />
//                                                                 <span>
//                                                                     Public
//                                                                 </span>
//                                                             </div>
//                                                         )}
//                                                     </div>
//                                                 </div>
//                                                 <div className="flex justify-between w-full mt-1">
//                                                     <span className="text-xs text-muted-foreground truncate max-w-[90%]">
//                                                         {repo.full_name}
//                                                     </span>
//                                                     <span className="text-xs text-muted-foreground">
//                                                         {repo.default_branch}
//                                                     </span>
//                                                 </div>
//                                             </div>
//                                         </Button>
//                                     </li>
//                                 ))}
//                             </ul>
//                         ) : (
//                             <div className="flex flex-col items-center justify-center py-8 text-muted-foreground h-full">
//                                 <div className="text-center mb-4">
//                                     {searchQuery
//                                         ? 'No repositories found matching your search.'
//                                         : 'No repositories found.'}
//                                 </div>
//                                 <Button
//                                     variant="outline"
//                                     size="sm"
//                                     onClick={fetchRepositories}
//                                     disabled={authState.loading}
//                                     className="w-auto"
//                                 >
//                                     {authState.loading ? (
//                                         <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                     ) : (
//                                         <RefreshCw className="mr-2 h-4 w-4" />
//                                     )}
//                                     Refresh Repositories
//                                 </Button>
//                             </div>
//                         )}
//                     </div>
//                 )}
//             </CardContent>
//         </Card>
//     );
// }

import { Loader2, LogOut, Search, Lock, Globe } from 'lucide-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import { RepositoryType } from '@/validation/repositorySchema';
import { useState } from 'react';

import { useGitHubRepos } from '@/hooks/use-github-repos';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from '@/components/ui/tooltip';

interface RepositoryListProps {
    selectedRepo: RepositoryType | null;
    setSelectedRepo: (repo: RepositoryType) => void;
    handleDisconnect: () => void;
}

export default function RepositoryList({
    selectedRepo,
    setSelectedRepo,
    handleDisconnect,
}: RepositoryListProps) {
    const { state, actions } = useGitHubRepos();
    const { repos } = state;
    const { authGithub } = actions;

    const [searchQuery, setSearchQuery] = useState('');
    const filteredRepos = repos
        ? repos.filter((repo: RepositoryType) =>
              repo.full_name.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : [];
    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="pb-3">
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle>GitHub Repositories</CardTitle>
                        <CardDescription>
                            Select a repository to use for your API service
                        </CardDescription>
                    </div>
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={handleDisconnect}
                                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                                >
                                    <LogOut className="h-5 w-5" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Disconnect from GitHub</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </div>
            </CardHeader>
            <CardContent className="space-y-4 flex-1 overflow-hidden flex flex-col">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="text"
                        placeholder="Search repositories..."
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {authGithub.isLoading ? (
                    <div className="flex items-center justify-center flex-1">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                ) : (
                    <div className="overflow-y-auto flex-1 pr-1">
                        {filteredRepos.length > 0 ? (
                            <ul className="space-y-2">
                                {filteredRepos.map((repo) => (
                                    <li key={repo.id}>
                                        <Button
                                            variant={
                                                selectedRepo?.id === repo.id
                                                    ? 'default'
                                                    : 'outline'
                                            }
                                            className={`w-full justify-start text-left h-auto py-3 ${
                                                selectedRepo?.id === repo.id
                                                    ? 'bg-primary text-primary-foreground'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                setSelectedRepo(repo)
                                            }
                                        >
                                            <div className="flex flex-col items-start w-full">
                                                <div className="flex items-center justify-between w-full">
                                                    <span className="font-medium truncate max-w-[70%]">
                                                        {repo.name}
                                                    </span>
                                                    <div className="flex items-center">
                                                        {repo.private ? (
                                                            <div className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                                                                <Lock className="h-3 w-3" />
                                                                <span>
                                                                    Private
                                                                </span>
                                                            </div>
                                                        ) : (
                                                            <div className="flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                                                                <Globe className="h-3 w-3" />
                                                                <span>
                                                                    Public
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex justify-between w-full mt-1">
                                                    <span className="text-xs text-muted-foreground truncate max-w-[90%]">
                                                        {repo.full_name}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {repo.default_branch}
                                                    </span>
                                                </div>
                                            </div>
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-8 text-muted-foreground h-full">
                                <div className="text-center mb-4">
                                    {searchQuery
                                        ? 'No repositories found matching your search.'
                                        : 'No repositories found.'}
                                </div>
                                {/* <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={fetchRepositories}
                                    disabled={authState.loading}
                                    className="w-auto"
                                >
                                    {authState.loading ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <RefreshCw className="mr-2 h-4 w-4" />
                                    )}
                                    Refresh Repositories
                                </Button> */}
                            </div>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
