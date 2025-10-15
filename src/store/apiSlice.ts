import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type SortOption =
    | 'newest'
    | 'oldest'
    | 'name-asc'
    | 'name-desc'
    | 'state';
export type ViewMode = 'grid' | 'list';

interface ApiState {
    filters: {
        searchQuery: string;
        category: string | null;
        tags: string[];
    };
    sort: {
        option: SortOption;
    };
    pagination: {
        currentPage: number;
        itemsPerPage: number;
    };
    ui: {
        viewMode: ViewMode;
    };
}

const initialState: ApiState = {
    filters: {
        searchQuery: '',
        category: null,
        tags: [],
    },
    sort: {
        option: 'newest',
    },
    pagination: {
        currentPage: 1,
        itemsPerPage: 10,
    },
    ui: {
        viewMode: 'grid',
    },
};

const apiSlice = createSlice({
    name: 'apis',
    initialState,
    reducers: {
        // Filter actions
        setSearchQuery: (state, action: PayloadAction<string>) => {
            state.filters.searchQuery = action.payload;
            state.pagination.currentPage = 1;
        },
        setCategory: (state, action: PayloadAction<string | null>) => {
            state.filters.category = action.payload;
            state.pagination.currentPage = 1;
        },
        toggleTag: (state, action: PayloadAction<string>) => {
            const index = state.filters.tags.indexOf(action.payload);
            if (index === -1) {
                state.filters.tags.push(action.payload);
            } else {
                state.filters.tags.splice(index, 1);
            }
            state.pagination.currentPage = 1;
        },

        // Sort actions
        setSortOption: (state, action: PayloadAction<SortOption>) => {
            state.sort.option = action.payload;
        },

        // Pagination actions
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.pagination.currentPage = action.payload;
        },

        // UI actions
        setViewMode: (state, action: PayloadAction<ViewMode>) => {
            state.ui.viewMode = action.payload;
        },

        // Reset all
        resetFilters: (state) => {
            state.filters = initialState.filters;
            state.pagination.currentPage = 1;
        },
    },
});

export const {
    setSearchQuery,
    setCategory,
    toggleTag,
    setSortOption,
    setViewMode,
    setCurrentPage,
    resetFilters,
} = apiSlice.actions;

export default apiSlice.reducer;
