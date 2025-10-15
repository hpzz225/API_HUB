import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface VerificationState {
    resetPasswordUserId: string;
    resetPasswordEmail: string;
    resetPasswordCodeTime: number | null;
    verificationEmail: string;
    verificationCodeTime: number | null;
}

const initialState: VerificationState = {
    resetPasswordUserId: '',
    resetPasswordEmail: '',
    resetPasswordCodeTime: null,
    verificationEmail: '',
    verificationCodeTime: null,
};

const verificationSlice = createSlice({
    name: 'verification',
    initialState: initialState,
    reducers: {
        setForgotPasswordData: (
            state,
            action: PayloadAction<{
                userId: string;
                email: string;
                codeTime: number | null;
            }>
        ) => {
            state.resetPasswordUserId = action.payload.userId;
            state.resetPasswordEmail = action.payload.email;
            state.resetPasswordCodeTime = action.payload.codeTime;
        },
        clearForgotPasswordData: (state) => {
            state.resetPasswordUserId = '';
            state.resetPasswordEmail = '';
            state.resetPasswordCodeTime = null;
        },

        setVerificationData: (
            state,
            action: PayloadAction<{ email: string; codeTime: number }>
        ) => {
            state.verificationEmail = action.payload.email;
            state.verificationCodeTime = action.payload.codeTime;
        },
        clearVerificationData: (state) => {
            state.verificationEmail = '';
            state.verificationCodeTime = null;
        },
    },
});

export const {
    setForgotPasswordData,
    clearForgotPasswordData,
    setVerificationData,
    clearVerificationData,
} = verificationSlice.actions;
export default verificationSlice.reducer;
