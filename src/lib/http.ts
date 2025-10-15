import { apiConfig } from '@/services/apiConfig';
import { LoginResType } from '@/validation/authSchema';
import { jwtDecode } from 'jwt-decode';
import { log, logError } from './utils';
import { store } from '@/store/store';
import { clearAuth, setCredentials } from '@/store/authSlice';

const BUFFER_MINUTES = import.meta.env.MODE === 'production' ? 2 : 57;

type CustomOptions = Omit<RequestInit, 'method'> & {
    baseUrl?: string | undefined;
};

export class HttpError extends Error {
    constructor(
        public status: number,
        public payload: { message: string; [key: string]: unknown }
    ) {
        super(`${payload.message || 'Unknown error'}`);
    }
}

const normalizePath = (path: string): string => {
    try {
        const url = new URL(path, window.location.origin);
        return url.pathname.replace(/^\/+/, '').replace(/\/+$/, '');
    } catch (error) {
        logError(error);
        return path.replace(/^\/+/, '').replace(/\/+$/, '');
    }
};

let isRefreshing = false;
let refreshPromise: Promise<void> | null = null;

const getTokenExpiration = (token: string): number | null => {
    try {
        const decoded = jwtDecode<{ exp?: number }>(token);
        return decoded.exp ? decoded.exp * 1000 : null;
    } catch {
        return null;
    }
};

const isTokenExpiring = (token: string): boolean => {
    try {
        const decoded = jwtDecode<{ exp?: number }>(token);
        if (!decoded?.exp) return true;

        const now = Date.now();
        const expiresAt = decoded.exp * 1000;
        const remaining = expiresAt - now;

        if (remaining <= 0) {
            return true;
        }
        log(
            `🕒 Token will expire in: ${Math.floor(
                (expiresAt - now) / 1000 / 60
            )} minutes`
        );
        return remaining < BUFFER_MINUTES * 60 * 1000;
    } catch (error) {
        log(error);
        return true;
    }
};

const refreshAccessToken = async (): Promise<void> => {
    if (isRefreshing) {
        return refreshPromise as Promise<void>;
    }

    isRefreshing = true;
    refreshPromise = (async () => {
        log('🔄 Refreshing token...');
        try {
            const response = await apiConfig.refreshToken();
            const newAccessToken = response?.payload?.data?.accessToken;

            if (!newAccessToken) {
                throw new Error('Invalid token response');
            }

            const currentState = store.getState().auth;
            const currentUser = currentState.user;

            if (!currentUser) {
                logError('User data is missing during token refresh');
                store.dispatch(clearAuth());
                window.location.href = '/signin';
                throw new Error('User data not found');
            }

            log('✅ Token refresh successful');
            store.dispatch(
                setCredentials({
                    token: newAccessToken,
                    user: currentUser,
                })
            );
            scheduleTokenRefresh(newAccessToken);
        } catch (error) {
            logError('Error refreshing token:', error);
            store.dispatch(clearAuth());
            window.location.href = '/signin';
            throw error;
        } finally {
            isRefreshing = false; // Reset trạng thái
        }
    })();

    try {
        await refreshPromise;
    } finally {
        isRefreshing = false;
        refreshPromise = null;
    }
};

let refreshTimeout: NodeJS.Timeout | null = null;

const scheduleTokenRefresh = (token: string): void => {
    if (refreshTimeout) {
        clearTimeout(refreshTimeout);
        log('🕒 Cancelled previous token refresh schedule');
    }

    const expiresAt = getTokenExpiration(token);
    if (!expiresAt) {
        logError('❌ Cannot determine token expiration');
        return;
    }

    const now = Date.now();
    const remainingTime = expiresAt - now;
    const refreshTime = Math.max(remainingTime - BUFFER_MINUTES * 60 * 1000, 0);

    log(`⏳ Time remaining: ${Math.floor(remainingTime / 1000 / 60)} minutes`);
    log(`⏰ Will refresh in ${Math.floor(refreshTime / 1000 / 60)} minutes`);

    refreshTimeout = setTimeout(() => {
        log('🔔 Executing token refresh');
        refreshAccessToken().catch((error) => {
            logError('❌ Error during automatic token refresh:', error);
        });
    }, refreshTime);
};

const checkTokenOnStartup = (): void => {
    const token = store.getState().auth.token; // Lấy token từ Redux store
    if (!token) return;

    try {
        const decoded = jwtDecode<{ exp?: number }>(token);
        if (!decoded.exp || decoded.exp * 1000 < Date.now()) {
            store.dispatch(clearAuth());
            return;
        }
        scheduleTokenRefresh(token);
    } catch (error) {
        store.dispatch(clearAuth());
        logError('Startup token check failed:', error);
    }
};

const request = async <Response>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    url: string,
    options?: CustomOptions
): Promise<{ status: number; payload: Response }> => {
    const updatedOptions = {
        ...options,
        credentials: 'include' as RequestCredentials,
    };

    const token = store.getState().auth.token;
    if (token && isTokenExpiring(token)) {
        try {
            await refreshAccessToken();
        } catch (error) {
            logError('Failed to refresh token before request:', error);
            store.dispatch(clearAuth());
            window.location.href = '/signin';
            throw new HttpError(401, { message: 'Token refresh failed' });
        }
    }

    const latestToken = store.getState().auth.token;
    const headers: Record<string, string> = {};
    const isFormData = updatedOptions?.body instanceof FormData;
    if (!isFormData) {
        headers['Content-Type'] = 'application/json';
    }
    if (latestToken) {
        headers['Authorization'] = `Bearer ${latestToken}`;
    }

    const res = await fetch(url, {
        ...updatedOptions,
        headers: { ...headers, ...updatedOptions?.headers },
        body: isFormData
            ? updatedOptions.body
            : updatedOptions?.body
            ? JSON.stringify(updatedOptions.body)
            : undefined,
        method,
    });

    // console.log('res', res);

    let payload: Response;
    const text = await res.text();
    // console.log('Response text:', text);

    try {
        payload =
            text && text.trim().startsWith('{')
                ? JSON.parse(text)
                : (text as unknown as Response);
    } catch (error) {
        console.error('Error parsing response:', error);
        throw new HttpError(res.status, {
            message: text || 'Failed to parse response',
        });
    }
    if (!res.ok) {
        if (res.status === 401) {
            logError('Session expired - Logging out');
            store.dispatch(clearAuth());
            window.location.href = '/signin';
            return {
                status: 401,
                payload: { message: 'Unauthorized' } as unknown as Response,
            };
        }

        // if (res.status === 400) {
        //     const errorPayload = payload as {
        //         message: string;
        //         errors?: Record<string, string[]>;
        //     };
        //     const errorMessage =
        //         errorPayload.errors &&
        //         Object.keys(errorPayload.errors).length > 0
        //             ? Object.entries(errorPayload.errors)
        //                   .map(
        //                       ([field, messages]) =>
        //                           `${field}: ${messages.join(', ')}`
        //                   )
        //                   .join('; ')
        //             : errorPayload.message || 'Bad Request';
        //     toast({
        //         title: 'Bad Request',
        //         description: errorMessage,
        //         variant: 'destructive',
        //     });
        // }
        throw new HttpError(
            res.status,
            payload as unknown as { message: string; [key: string]: unknown }
        );
    }

    const normalizedPath = normalizePath(url);
    if (normalizedPath === 'api/users/login') {
        const result = payload as unknown as LoginResType;
        if (result?.data?.token) {
            log('🔄 Updating token from login response');
            store.dispatch(
                setCredentials({
                    token: result.data.token,
                    user: result.data.user,
                })
            );
            scheduleTokenRefresh(result.data.token);
        }
    } else if (normalizedPath === 'api/users/logout') {
        log('🧹 Clearing user data after logout');
        store.dispatch(clearAuth());
        if (refreshTimeout) {
            clearTimeout(refreshTimeout);
            refreshTimeout = null;
        }
    }

    return { status: res.status, payload };
};

checkTokenOnStartup();

const http = {
    get<Response>(url: string, options?: Omit<CustomOptions, 'body'>) {
        return request<Response>('GET', url, options);
    },
    post<Response>(
        url: string,
        body: unknown,
        options?: Omit<CustomOptions, 'body'>
    ) {
        return request<Response>('POST', url, {
            ...options,
            body: body as BodyInit,
        });
    },
    put<Response>(url: string, body: unknown, options?: CustomOptions) {
        return request<Response>('PUT', url, {
            ...options,
            body: body as BodyInit,
        });
    },
    delete<Response>(url: string, options?: CustomOptions) {
        return request<Response>('DELETE', url, options);
    },
};

export default http;
