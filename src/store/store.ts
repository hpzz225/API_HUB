import { combineReducers, configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';
import sessionStorage from 'redux-persist/lib/storage/session';
import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';
import authReducer from './authSlice';
import verificationReducer from './verificationSlice';
import reposReducer from './reposSlice';
import apiReducer from './apiSlice';
const authPersistConfig = {
    key: 'auth',
    storage,
};

const verificationPersistConfig = {
    key: 'verification',
    storage: sessionStorage,
};

const reposPersistConfig = {
    key: 'repos',
    storage,
};

const apiPersistConfig = {
    key: 'apis',
    storage,
};
const rootReducer = combineReducers({
    auth: persistReducer(authPersistConfig, authReducer),
    verification: persistReducer(
        verificationPersistConfig,
        verificationReducer
    ),
    repos: persistReducer(reposPersistConfig, reposReducer),
    apis: persistReducer(apiPersistConfig, apiReducer),
});

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [
                    FLUSH,
                    REHYDRATE,
                    PAUSE,
                    PERSIST,
                    PURGE,
                    REGISTER,
                ],
                ignoredPaths: ['_persist'],
            },
        }),
});

export const persistor = persistStore(store);

// // Kiểm tra
// persistor.subscribe(() => {
//     const state = store.getState();
//     log('Persisted state:', state);
// });

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
