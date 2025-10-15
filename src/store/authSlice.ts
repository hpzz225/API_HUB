import { AccountSchemaType } from '@/validation/accountSchema';
import { LoginResType } from '@/validation/authSchema';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
    isAuthenticated: boolean;
    user: AccountSchemaType | null;
    token: string | null;
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    token: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (
            state,
            action: PayloadAction<LoginResType['data'] | null>
        ) => {
            if (action.payload) {
                state.token = action.payload.token;
                state.user = action.payload.user;
                state.isAuthenticated = true;
            } else {
                state.token = null;
                state.user = null;
                state.isAuthenticated = false;
            }
        },
        clearAuth: (state) => {
            Object.assign(state, initialState);
        },
        updateUser: (
            state,
            action: PayloadAction<Partial<AccountSchemaType>>
        ) => {
            if (state.user) {
                state.user = {
                    ...state.user,
                    ...action.payload,
                };
            }
        },
    },
});

export const { setCredentials, clearAuth, updateUser } = authSlice.actions;
export default authSlice.reducer;
