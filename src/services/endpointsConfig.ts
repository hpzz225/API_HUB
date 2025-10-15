import envConfig from '@/configure';

export const AUTH_ENDPOINT = {
    REGISTER: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/register`,
    LOGIN: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/login`,
    LOGIN_GOOGLE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/authen-google-account`,
    FORGOT_PASSWORD: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/forgot-password`,
    RESET_PASSWORD: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/reset-password`,
    VERIFY_EMAIL: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/verify-email`,
    RESEND_VERIFY_CODE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/resend-verification-code`,
    REFRESH_TOKEN: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/refresh-token`,
    PROFILE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/me`,
    UPDATE_PROFILE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users`,
    CONNECT_STRIPE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/stripe/onboarding`,
    STRIPE_LOGIN_LINK: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/stripe/login-link`,
    LOGOUT: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/users/logout`,
};

export const CATEGORY_ENDPOINT = {
    GET_ALL_CATEGORIES: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/categories`,
    GET_CATEGORY_BY_ID: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/categories`,
};

export const TAG_ENDPOINT = {
    GET_ALL_TAGS: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/tags`,
    GET_TAG_BY_ID: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/tags`,
};
export const GITHUB_AUTH_ENDPOINT = {
    LOGIN_GITHUB: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/github/login-github`,
    EXCHANGE_CODE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/github/exchange-code`,
    AUTH_CALLBACK: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/github/auth-callback`,
    REPO_FILES: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/github/get-repo-file`,
    GET_BRANCHES: (fullName: string, githubToken?: string) =>
        `${
            envConfig.VITE_PUBLIC_API_ENDPOINT
        }/github/branches?fullName=${encodeURIComponent(
            fullName
        )}&githubToken=${githubToken ? githubToken : ''}`,
};
export const PERSONAL_ENDPOINT = {
    MY_NODE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/me/nodes`,
    MY_APIS: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/me/apis`,
};
//transaction
export const TRANSACTION_ENDPOINT = {
    GET_MY_TRANSACTION: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/me/transactions`,
    REFUND_NODE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/transaction/refund`,
    UPGRADE_TIER: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/transaction/upgrade`,
};
//POD ENDPOINT
export const K8S_ENDPOINT = {
    GET_PODS: (nodeId: string, apiId: string) =>
        `${envConfig.VITE_PUBLIC_API_ENDPOINT}/k8s/${nodeId}/${apiId}/pods`,
    GET_POD_LOGS: (nodeId: string, podName: string, containerName?: string) =>
        `${envConfig.VITE_PUBLIC_API_ENDPOINT}/k8s/${nodeId}/pods/${podName}/logs?containerName=${containerName}`,
    GET_RESOURCE_QUOTA: (nodeId: string) =>
        `${envConfig.VITE_PUBLIC_API_ENDPOINT}/k8s/${nodeId}/resource-quota`,
    GET_RESOURCE_USAGE: (nodeId: string) =>
        `${envConfig.VITE_PUBLIC_API_ENDPOINT}/k8s/${nodeId}/resource-usage`,
    DEPLOY_API: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/k8s/deploy/v2`,
    DELETE_NAMESPACE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/k8s/namespace`,
    RE_DEPLOY: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/k8s/redeploy`,
};
export const API_SERVICE_ENDPOINT = {
    SUBMIT_API_SERVICE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/apiservice/submit`,
    GET_API_SERVICE_BY_PROVIDER: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/apiservice`,
    DELETE_API_SERVICE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/apiservice`,
    ADD_DEMO_NODE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/apiservice/add-demo-node`,
};
export const ACCOUNT_ENDPOINT = {
    BAN_ACCOUNT: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/accounts/ban`,
    UNBAN_ACCOUNT: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/accounts/unban`,
};
export const ODATA_ENDPOINT = {
    GET_ODATA: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/v1/odata/users`,
};
export const NEWS_ENDPOINT = {
    GET_ODATA_NEWS: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/v1/odata/news`,
    GET_PUBLISHED_NEWS: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/v1/odata/published-news`,
    GET_NEW_DETAIL: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/news`,
};
export const APISERVICE_ENDPOINT = {
    GET_ALL_APISERVICE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/v1/odata/published-apis`,
    GET_ALL_SUBMITTED_APISERVICE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/v1/odata/submitted-apis`,
    GET_API_SERVICE_BY_CLIENT: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/apiservice/published`,
    ASSIGN_API_SERVICE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/apiservice/assign-staff`,
};

export const NODE_TIERS_ENDPOINT = {
    GET_NODE_TIERS: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/node-tiers/current-configs`,
    GET_NODE_TIERS_BY_ID: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/node-tiers`,
    GET_NODE_TIERS_HISTORY: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/node-tiers/history`,
};

export const STRIPE_ENDPOINT = {
    CREATE_CHECKOUT_SESSION: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/stripe/create-checkout-session/`,
    CHECKOUT_SUCCESS: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/stripe/checkout-success`,
};
export const SUPPORTTICKET_ENDPOINT = {
    GET_ALL_SUPPORT_TICKET: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/v1/odata/support-tickets`,
};
export const METRICS_ENDPOINT = {
    CHECK_NODES_REQUEST: (nodeId: string, timeRange: string) =>
        `${envConfig.VITE_PUBLIC_API_ENDPOINT}/metrics/node-requests?nodeId=${nodeId}&timeRange=${timeRange}`,
    PROVIDER_COMMISSIONS: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/metrics/provider-commissions`,
};
export const DOCKER_COMPOSE_ENDPOINT = {
    EXTRACT_ENV_VARS: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/docker-compose/extract-env-vars
`,
};

export const NODE_ENDPOINT = {
    RENEW_NODE: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/node/renew`,
};
export const API_KEY = {
    REGEN_API_KEY: `${envConfig.VITE_PUBLIC_API_ENDPOINT}/api-key/regen-api-key`,
};
