import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { Toaster } from './components/ui/toaster.tsx';
import { Provider } from 'react-redux';
import { persistor, store } from './store/store.ts';
import { PersistGate } from 'redux-persist/integration/react';
import QueryProvider from './lib/react-query/query-provider.tsx';
// import { StrictMode } from 'react';
createRoot(document.getElementById('root')!).render(
    // <StrictMode>
    <Provider store={store}>
        <QueryProvider>
            <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
                <Toaster />
                <GoogleOAuthProvider clientId="554457340211-dkei67s4qk6a4oakk49h9fgrt2r2vt9d.apps.googleusercontent.com">
                    <App />
                </GoogleOAuthProvider>
            </PersistGate>
        </QueryProvider>
    </Provider>
    // </StrictMode>
);
