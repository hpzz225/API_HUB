import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RepositoryType } from '@/validation/repositorySchema';

interface RepoState {
    repos: RepositoryType[] | null;
    githubUser: RepositoryType['owner'] | null;
    selectedRepo: RepositoryType | null;
    searchQuery: string;
}

const initialState: RepoState = {
    repos: null,
    githubUser: null,
    selectedRepo: null,
    searchQuery: '',
};

const reposSlice = createSlice({
    name: 'repo',
    initialState,
    reducers: {
        setRepos(state, action: PayloadAction<RepositoryType[]>) {
            state.repos = action.payload;
            if (action.payload.length > 0 && !state.githubUser) {
                state.githubUser = action.payload[0].owner;
            }
        },
        setGithubUser(
            state,
            action: PayloadAction<RepositoryType['owner'] | null>
        ) {
            state.githubUser = action.payload;
        },
        setSelectedRepo(state, action: PayloadAction<RepositoryType | null>) {
            state.selectedRepo = action.payload;
        },
        setSearchQuery(state, action: PayloadAction<string>) {
            state.searchQuery = action.payload;
        },
        clearRepoState(state) {
            state.repos = null;
            state.githubUser = null;
            state.selectedRepo = null;
            state.searchQuery = '';
        },
    },
});

export const {
    setRepos,
    setGithubUser,
    setSearchQuery,
    setSelectedRepo,
    clearRepoState,
} = reposSlice.actions;

export default reposSlice.reducer;
