import CustomerLayout from '@/layout/CustomerLayout';
import ProviderLayout from '@/layout/ProviderLayout';

import FAQ from '@/pages/FAQ';
import ForgetPassword from '@/pages/ForgotPassword';
import Home from '@/pages/home/Home';
import MarketPlace from '@/pages/marketplace/MarketPlacePage';
import ProfilePage from '@/pages/profile/Profile';
import ResetPassword from '@/pages/ResetPassword';
import SignIn from '@/pages/SignIn';
import SignUp from '@/pages/SignUp';
import VerifyEmailPage from '@/pages/VerifyEmail';
import { Route } from '@/types';
import { AdminLayout } from '@/layout/AdminLayout';

import ApiManagerPage from '@/pages/admin/AdminApiManage';

import AccountsPage from '@/pages/admin/AdminAccount';
import FinancialPage from '@/pages/admin/AdminFinan';
import LogsPage from '@/pages/admin/AdminLogs';
import { StaffLayout } from '@/layout/StaffLayout';
import AdminProfile from '@/pages/admin/AdminProfile';
import StaffProfilePage from '@/pages/staff/StaffProfile';
import StaffServices from '@/pages/staff/StaffServices';
import NotFound from '@/pages/NotFound';
import AuthCallback from '@/pages/provider/AuthCallBack';
import { NewsPage } from '@/pages/news/News';
import NewDetail from '@/pages/news/NewDetail';
import NodeTiersPage from '@/pages/node-tier/NodeTiersPage';
import { PaymentPage } from '@/pages/payment/PaymentPage';
import NodeManagementPage from '@/pages/node-manangement/NodeMangementPage';
import ApiManagementPage from '@/pages/provider/api-management/ApiManagementPage';
import NewApiServicePage from '@/pages/provider/new-api-service-page/NewApiServicePage';
import ApiDetailPage from '@/pages/api-detail/ApiDetail';
import TransactionPage from '@/pages/transaction/TransactionPage';
import StaffNews from '@/pages/staff/StaffNews';
import ProviderApiDetail from '@/pages/provider/apidetail/ProviderApiDetail';
import AdminSupportTicket from '@/pages/admin/AdminSupportTicket';
import StaffSupportTickets from '@/pages/staff/StaffSupportTicket';
import TicketLayout from '@/layout/TicketLayout';
import { ClientTicketsPage } from '@/pages/support-tickets/client-tickets-page';
import { ProviderTicketsPage } from '@/pages/support-tickets/provider-tickets-page';
import AdminDashboard from '@/pages/admin/AdminDashboard';
import { EditApiServicePage } from '@/pages/edit-api-service/EditApiServicePage';
import AdminNodeTier from '@/pages/admin/AdminNodeTier';
import AdminSystem from '@/pages/admin/AdminSystem';
import PerformancePage from '@/pages/admin/AdminPerfor';
import StaffDashboard from '@/pages/staff/StaffDashboard';

export const ROUTE_PATHS = {
    HOME: '/',
    MARKETPLACE: '/marketplace',
    FAQ: '/resource/faq',
    SIGN_UP: '/signup',
    SIGN_IN: '/signin',
    VERIFY_EMAIL: '/verify-email',
    RESET_PASSWORD: '/reset-password',
    FORGOT_PASSWORD: '/forgot-password',
    PROFILE: '/profile',
    NEWS: '/news',
    NEWDETAILS: '/news/:id',
    NODE_TIERS: '/node-tiers',
    NODE_MANAGEMENT_CLIENT: '/my-node',
    SUCCESS: '/payment',
    TRANSACTION: '/transaction',
    MY_SUPPORT_TICKET: '/my-support-ticket',
    CLIENT_SUPPORT_TICKET: '/client-support-ticket',
};

export const ROUTE_PATHS_ADMIN = {
    HOME: '/dashboard',
    ACCOUNTS: '/accounts',
    APIMANAGER: '/admin-api-manager',
    SUPPORTTICKET: '/admin-support-ticket',
    PERFORMANCE: '/performance',
    LOGS: '/logs',
    SYSTEM_CONFIG: '/system-config',
    FINANCES: '/finances',
    ADMINPROFILE: '/admin-profile',
    NODE_TIER_CONFIG: '/node-tier-config',
};
export const ROUTE_PATHS_STAFF = {
    HOME: '/staff-dashboard',
    STAFFSERVICES: '/staff-services',
    STAFFSUPPORT: '/staff-support-ticket',
    STAFFPROFILE: '/staff-profile',
    STAFFNEWS: '/staff-news',
};
export const ROUTE_PATHS_PROVIDER = {
    PROVIDER_API_DETAIL: '/provider/apis/:id',
    PROVIDER_API: '/provider/apis',
    PROVIDER_NEW: '/provider/new',
    PROVIDER_AUTH_CALLBACK: '/github-auth/callback',
    // PROVIDER_API_MANAGEMENT: '/api-management',
    PROVIDER_API_OVERVIEW: '/provider/overview',
    PROVIDER_API_APIS: '/provider/apis',
    // PROVIDER_API_DEMO_NODES: '/provider/demo-nodes',
    PROVIDER_API_REVENUE: '/provider/revenue',
    PROVIDER_API_SETTINGS: '/provider/settings',
    PROVIDER_SUPPORT_TICKET: '/provider/support-ticket',
    PROVIDER_API_SERVICE_EDIT: '/provider/apis/:id/edit',
};

export const routes: Route[] = [
    //client
    {
        path: ROUTE_PATHS.SIGN_UP,
        component: SignUp,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
    {
        path: ROUTE_PATHS.SIGN_IN,
        component: SignIn,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
    {
        path: ROUTE_PATHS.FORGOT_PASSWORD,
        component: ForgetPassword,
        layout: CustomerLayout,
        navbarType: 'full',
    },
    {
        path: ROUTE_PATHS.VERIFY_EMAIL,
        component: VerifyEmailPage,
        layout: CustomerLayout,
    },
    {
        path: ROUTE_PATHS.RESET_PASSWORD,
        component: ResetPassword,
        layout: CustomerLayout,
        navbarType: 'full',
    },
    {
        path: ROUTE_PATHS.HOME,
        component: Home,
        layout: CustomerLayout,
        navbarType: 'default',
        public: true,
    },
    {
        path: ROUTE_PATHS.MARKETPLACE,
        component: MarketPlace,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
    {
        path: ROUTE_PATHS.FAQ,
        component: FAQ,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
    {
        path: ROUTE_PATHS.NEWS,
        component: NewsPage,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
    {
        path: ROUTE_PATHS.NODE_TIERS,
        component: NodeTiersPage,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
    {
        path: ROUTE_PATHS.NEWDETAILS,
        component: NewDetail,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
    {
        path: ROUTE_PATHS.TRANSACTION,
        component: TransactionPage,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
    {
        path: `${ROUTE_PATHS.MARKETPLACE}/:id`,
        component: ApiDetailPage,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
    {
        path: ROUTE_PATHS.PROFILE,
        component: ProfilePage,
        layout: CustomerLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },

    {
        path: ROUTE_PATHS.NODE_MANAGEMENT_CLIENT,
        component: NodeManagementPage,
        layout: ProviderLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },

    {
        path: ROUTE_PATHS.CLIENT_SUPPORT_TICKET,
        component: ClientTicketsPage,
        layout: TicketLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },
    {
        path: ROUTE_PATHS_PROVIDER.PROVIDER_SUPPORT_TICKET,
        component: ProviderTicketsPage,
        layout: TicketLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },
    {
        path: ROUTE_PATHS.SUCCESS,
        component: PaymentPage,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },

    {
        path: ROUTE_PATHS_ADMIN.HOME,
        component: AdminDashboard,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    {
        path: ROUTE_PATHS_ADMIN.ACCOUNTS,
        component: AccountsPage,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    {
        path: ROUTE_PATHS_ADMIN.APIMANAGER,
        component: ApiManagerPage,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    {
        path: ROUTE_PATHS_ADMIN.SUPPORTTICKET,
        component: AdminSupportTicket,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    {
        path: ROUTE_PATHS_ADMIN.PERFORMANCE,
        component: PerformancePage,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    {
        path: ROUTE_PATHS_ADMIN.SYSTEM_CONFIG,
        component: AdminSystem,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    {
        path: ROUTE_PATHS_ADMIN.NODE_TIER_CONFIG,
        component: AdminNodeTier,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    {
        path: ROUTE_PATHS_ADMIN.LOGS,
        component: LogsPage,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    {
        path: ROUTE_PATHS_ADMIN.FINANCES,
        component: FinancialPage,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    {
        path: ROUTE_PATHS_ADMIN.ADMINPROFILE,
        component: AdminProfile,
        layout: AdminLayout,
        condition: true,
        roles: ['Admin'],
    },
    // provider
    {
        path: ROUTE_PATHS_PROVIDER.PROVIDER_API_DETAIL,
        component: ProviderApiDetail,
        layout: ProviderLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },
    {
        path: ROUTE_PATHS_PROVIDER.PROVIDER_NEW,
        // component: GithubIntegration,
        component: NewApiServicePage,
        layout: ProviderLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },
    {
        path: ROUTE_PATHS_PROVIDER.PROVIDER_API_SERVICE_EDIT,
        component: EditApiServicePage,
        layout: ProviderLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },

    {
        path: ROUTE_PATHS_PROVIDER.PROVIDER_AUTH_CALLBACK,
        component: AuthCallback,
        layout: ProviderLayout,
    },

    // {
    //     path: ROUTE_PATHS_PROVIDER.PROVIDER_API_MANAGEMENT,
    //     component: ApiManagementPage,
    //     layout: ProviderLayout,
    //     navbarType: 'full',
    //     condition: true,
    //     roles: ['User'],
    // },
    // Overview tab
    {
        path: ROUTE_PATHS_PROVIDER.PROVIDER_API_OVERVIEW,
        component: ApiManagementPage,
        layout: ProviderLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },
    // APIs tab
    {
        path: ROUTE_PATHS_PROVIDER.PROVIDER_API_APIS,
        component: ApiManagementPage,
        layout: ProviderLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },
    // Demo Nodes tab
    // {
    //     path: ROUTE_PATHS_PROVIDER.PROVIDER_API_DEMO_NODES,
    //     component: ApiManagementPage,
    //     layout: ProviderLayout,
    //     navbarType: 'full',
    //     condition: true,
    //     roles: ['User'],
    // },
    // Revenue tab
    {
        path: ROUTE_PATHS_PROVIDER.PROVIDER_API_REVENUE,
        component: ApiManagementPage,
        layout: ProviderLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },
    // Settings tab
    {
        path: ROUTE_PATHS_PROVIDER.PROVIDER_API_SETTINGS,
        component: ApiManagementPage,
        layout: ProviderLayout,
        navbarType: 'full',
        condition: true,
        roles: ['User'],
    },
    /// staff
    {
        path: ROUTE_PATHS_STAFF.HOME,
        component: StaffDashboard,
        layout: StaffLayout,
        navbarType: 'default',
        condition: true,
        roles: ['Staff'],
    },
    {
        path: ROUTE_PATHS_STAFF.STAFFPROFILE,
        component: StaffProfilePage,
        layout: StaffLayout,
        navbarType: 'default',
        condition: true,
        roles: ['Staff'],
    },
    {
        path: ROUTE_PATHS_STAFF.STAFFSERVICES,
        component: StaffServices,
        layout: StaffLayout,
        navbarType: 'default',
        condition: true,
        roles: ['Staff'],
    },
    {
        path: ROUTE_PATHS_STAFF.STAFFSUPPORT,
        component: StaffSupportTickets,
        layout: StaffLayout,
        navbarType: 'default',
        condition: true,
        roles: ['Staff'],
    },
    {
        path: ROUTE_PATHS_STAFF.STAFFNEWS,
        component: StaffNews,
        layout: StaffLayout,
        navbarType: 'default',
        condition: true,
        roles: ['Staff'],
    },
    {
        path: '*',
        component: NotFound,
        layout: CustomerLayout,
        navbarType: 'full',
        public: true,
    },
];
