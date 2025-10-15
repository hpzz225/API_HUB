import { ROUTE_PATHS, ROUTE_PATHS_ADMIN, ROUTE_PATHS_STAFF } from '@/router';
import { RootState } from '@/store/store';
import { useSelector } from 'react-redux';
import { Navigate, useLocation } from 'react-router-dom';

interface PublicRouteProps {
    children: React.ReactNode;
}

export const PublicRoute = ({ children }: PublicRouteProps) => {
    const user = useSelector((state: RootState) => state.auth.user);
    const location = useLocation();

    const restrictedForAdminAndStaff = [
        ROUTE_PATHS.HOME,
        ROUTE_PATHS.MARKETPLACE,
        ROUTE_PATHS.FAQ,
        //...
    ];

    const publicPaths = [ROUTE_PATHS.SIGN_IN, ROUTE_PATHS.SIGN_UP];
    if (user) {
        const redirect = location.state?.redirect;
        const additionalState = location.state || {};

        if (publicPaths.includes(location.pathname)) {
            if (redirect) {
                // Pass along any additional state (like nodeTierState) when redirecting
                return (
                    <Navigate to={redirect} state={additionalState} replace />
                );
            }
            if (user.role === 'Admin') {
                return <Navigate to={ROUTE_PATHS_ADMIN.HOME} replace />;
            }
            if (user.role === 'Staff') {
                return <Navigate to={ROUTE_PATHS_STAFF.HOME} replace />;
            }
            return <Navigate to={ROUTE_PATHS.HOME} replace />;
        }
        if (restrictedForAdminAndStaff.includes(location.pathname)) {
            if (user.role === 'Admin') {
                return <Navigate to={ROUTE_PATHS_ADMIN.HOME} replace />;
            }
            if (user.role === 'Staff') {
                return <Navigate to={ROUTE_PATHS_STAFF.HOME} replace />;
            }
        }
    }
    return children;
};
