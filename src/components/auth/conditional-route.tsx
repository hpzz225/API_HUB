import { ROUTE_PATHS, ROUTE_PATHS_ADMIN } from '@/router';
import { RootState } from '@/store/store';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

interface ConditionalRouteProps {
    children: React.ReactNode;
    roles?: string[];
}

export const ConditionalRoute = ({
    children,
    roles,
}: ConditionalRouteProps) => {
    const user = useSelector((state: RootState) => state.auth.user);

    if (!user) return <Navigate to={ROUTE_PATHS.SIGN_IN} replace />;

    if (roles && !roles.includes(user.role)) {
        switch (user.role) {
            case 'Admin':
                return <Navigate to={ROUTE_PATHS_ADMIN.HOME} replace />;
            case 'Staff':
                return <Navigate to={'/staff'} replace />;
            default:
                return <Navigate to={ROUTE_PATHS.HOME} replace />;
        }
    }
    return children;
};
