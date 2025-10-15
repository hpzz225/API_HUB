import http from '@/lib/http';

import {
    LoginFormData,
    RegisterFormData,
    LoginResType,
    RegisterResType,
    ForgotPasswordResType,
    ForgotPasswordFormData,
    ResetPasswordResType,
    ResetPasswordApiPayload,
    RefreshTokenResType,
    LogoutResType,
    VerifyEmailFormData,
    VerifyEmailResType,
} from '@/validation/authSchema';
import {
    ACCOUNT_ENDPOINT,
    API_SERVICE_ENDPOINT,
    APISERVICE_ENDPOINT,
    AUTH_ENDPOINT,
    CATEGORY_ENDPOINT,
    GITHUB_AUTH_ENDPOINT,
    NEWS_ENDPOINT,
    NODE_TIERS_ENDPOINT,
    ODATA_ENDPOINT,
    STRIPE_ENDPOINT,
    SUPPORTTICKET_ENDPOINT,
    K8S_ENDPOINT,
    TAG_ENDPOINT,
    TRANSACTION_ENDPOINT,
    PERSONAL_ENDPOINT,
    METRICS_ENDPOINT,
    DOCKER_COMPOSE_ENDPOINT,
    NODE_ENDPOINT,
    API_KEY,
} from './endpointsConfig';
import {
    AccountSchemaType,
    ProfileResType,
    ProfileUpdateFormData,
    ProfileUpdateResType,
    StripeResType,
    UserResType,
} from '@/validation/accountSchema';

import {
    AuthCallbackResType,
    BranchesResType,
    ExtractEnvVarsResType,
    FetchRepoFilesBodyType,
    FetchRepoFilesResType,
    LoginGitHubResType,
    SubmitApiBodyType,
    SubmitApiResType,
} from '@/validation/repositorySchema';
import {
    ApiDetailResType,
    DeleteMyApiResType,
    MyApiDetailResType,
    MyApiResType,
    PublishedApiResType,
} from '@/validation/apiSchema';
import {
    AddDemoNodeResType,
    DeleteNamespaceResType,
    DeployApiBodyType,
    MyNodeResType,
    NodeTierResType,
    NodeTiersHistoryResType,
    NodeTiersResType,
    PodLogsResType,
    PodResType,
    ReDeployBodyType,
    ReDeployResType,
    RefundNodeResType,
    RegenApiKeyResType,
    RenewBodyType,
    RenewResType,
    ResourceQuotaResType,
    ResourceUsageResType,
    UpgradeBodyType,
    UpgradeTierResType,
} from '@/validation/nodetierSchema';
import { CheckoutSchemaResType } from '@/validation/paymentSchema';
import {
    CategoryDetailResType,
    CategoryResType,
} from '@/validation/categorySchema';
import { TagDetailResType, TagResType } from '@/validation/tagSchema';

import { NewsDetailResType, NewsItemsResType } from '@/validation/newSchema';

import { SupportTicketType } from '@/types';
import { Transaction } from '@/hooks/use-transaction-api';

export const apiConfig = {
    register: (body: RegisterFormData) =>
        http.post<RegisterResType>(AUTH_ENDPOINT.REGISTER, body),

    login: (body: LoginFormData) =>
        http.post<LoginResType>(AUTH_ENDPOINT.LOGIN, body),

    loginWithGoogle: (token: string) =>
        http.post<LoginResType>(
            `${AUTH_ENDPOINT.LOGIN_GOOGLE}?token=${token}`,
            {}
        ),
    verifyEmail: (body: VerifyEmailFormData) =>
        http.post<VerifyEmailResType>(AUTH_ENDPOINT.VERIFY_EMAIL, body),
    forgotPassword: (body: ForgotPasswordFormData) =>
        http.post<ForgotPasswordResType>(AUTH_ENDPOINT.FORGOT_PASSWORD, body),

    resetPassword: (body: ResetPasswordApiPayload) =>
        http.post<ResetPasswordResType>(AUTH_ENDPOINT.RESET_PASSWORD, body),

    profile: () => http.get<ProfileResType>(AUTH_ENDPOINT.PROFILE),

    updateProfile: (body: ProfileUpdateFormData) =>
        http.put<ProfileUpdateResType>(AUTH_ENDPOINT.UPDATE_PROFILE, body),
    connectStripe: () =>
        http.get<StripeResType>(AUTH_ENDPOINT.CONNECT_STRIPE, {}),
    stripeLogin: () =>
        http.get<{
            success: boolean;
            data: string;
            statusCode: number;
            message: string;
        }>(AUTH_ENDPOINT.STRIPE_LOGIN_LINK),
    refreshToken: () =>
        http.post<RefreshTokenResType>(
            AUTH_ENDPOINT.REFRESH_TOKEN,
            {},
            {
                credentials: 'include',
            }
        ),
    logout: () => http.post<LogoutResType>(AUTH_ENDPOINT.LOGOUT, {}),

    resendVerifiedCodeEmail: (email: string) =>
        http.post<RefreshTokenResType>(
            `${AUTH_ENDPOINT.RESEND_VERIFY_CODE}?email=${encodeURIComponent(
                email
            )}`,
            {}
        ),

    getOdata: () => http.get<UserResType>(ODATA_ENDPOINT.GET_ODATA),
    //news
    getOdataNews: () =>
        http.get<NewsItemsResType>(NEWS_ENDPOINT.GET_ODATA_NEWS),
    getPublishedNews: () =>
        http.get<NewsItemsResType>(NEWS_ENDPOINT.GET_PUBLISHED_NEWS),
    getNewDetail: (id: string) =>
        http.get<NewsDetailResType>(
            `${NEWS_ENDPOINT.GET_NEW_DETAIL}/${id}`,
            {}
        ),
    //Odata apiservice
    getOdataApis: () =>
        http.get<PublishedApiResType>(APISERVICE_ENDPOINT.GET_ALL_APISERVICE),
    //get categories
    getCategories: () =>
        http.get<CategoryResType>(CATEGORY_ENDPOINT.GET_ALL_CATEGORIES),
    //get category detail
    getCategoryDetail: (id: string) =>
        http.get<CategoryDetailResType>(
            `${CATEGORY_ENDPOINT.GET_CATEGORY_BY_ID}/${id}`
        ),
    //get all tags
    getTags: () => http.get<TagResType>(TAG_ENDPOINT.GET_ALL_TAGS),
    // get tag details
    getTagDetails: (id: string) =>
        http.get<TagDetailResType>(`${TAG_ENDPOINT.GET_TAG_BY_ID}/${id}`),

    getOdataApisSubmitted: () =>
        http.get<PublishedApiResType>(
            APISERVICE_ENDPOINT.GET_ALL_SUBMITTED_APISERVICE
        ),
    getOdataSupportTicket: () =>
        http.get<SupportTicketType>(
            SUPPORTTICKET_ENDPOINT.GET_ALL_SUPPORT_TICKET
        ),

    getApiDetail: (Id: string) =>
        http.get<ApiDetailResType>(
            `${APISERVICE_ENDPOINT.GET_API_SERVICE_BY_CLIENT}/${Id}`,
            {}
        ),

    //provider get api
    getApiServiceDetail: (id: string) =>
        http.get<MyApiDetailResType>(
            `${API_SERVICE_ENDPOINT.GET_API_SERVICE_BY_PROVIDER}/${id}`,
            {}
        ),
    banUser: (userId: string) =>
        http.put<{ data: AccountSchemaType }>(
            `${ACCOUNT_ENDPOINT.BAN_ACCOUNT}/${userId}`,
            {}
        ),

    unbanUser: (userId: string) =>
        http.put<{ data: AccountSchemaType }>(
            `${ACCOUNT_ENDPOINT.UNBAN_ACCOUNT}/${userId}`,
            {}
        ),

    //github repos

    authGitHub: () =>
        http.post<LoginGitHubResType>(GITHUB_AUTH_ENDPOINT.LOGIN_GITHUB, {}),
    authCallback: (code: string, state: string) =>
        http.get<AuthCallbackResType>(
            `${GITHUB_AUTH_ENDPOINT.AUTH_CALLBACK}?code=${encodeURIComponent(
                code
            )}&state=${encodeURIComponent(state)}`,
            {}
        ),

    getBranches: (fullName: string, githubToken?: string) =>
        http.get<BranchesResType>(
            GITHUB_AUTH_ENDPOINT.GET_BRANCHES(fullName, githubToken)
        ),
    //github actions submit
    fetchRepoFiles: (data: FetchRepoFilesBodyType) =>
        http.get<FetchRepoFilesResType>(
            `${GITHUB_AUTH_ENDPOINT.REPO_FILES}?fullName=${encodeURIComponent(
                data.fullName
            )}&branch=${encodeURIComponent(data.branch)}${
                data.accessToken
                    ? `&accessToken=${encodeURIComponent(data.accessToken)}`
                    : ''
            }${
                data.dockerComposeFilePath
                    ? `&dockerComposeFilePath=${encodeURIComponent(
                          data.dockerComposeFilePath
                      )}`
                    : ''
            }`
        ),

    submitApiService: (body: SubmitApiBodyType) =>
        http.post<SubmitApiResType>(
            API_SERVICE_ENDPOINT.SUBMIT_API_SERVICE,
            body
        ),

    //deploy api
    deployApi: (body: DeployApiBodyType) =>
        http.post(K8S_ENDPOINT.DEPLOY_API, body),
    getCurrentNodeTiers: () =>
        http.get<NodeTiersResType>(NODE_TIERS_ENDPOINT.GET_NODE_TIERS),
    getNodeTiersHistory: () =>
        http.get<NodeTiersHistoryResType>(
            NODE_TIERS_ENDPOINT.GET_NODE_TIERS_HISTORY
        ),
    getNodeTierById: (id: string) =>
        http.get<NodeTierResType>(
            `${NODE_TIERS_ENDPOINT.GET_NODE_TIERS_BY_ID}/${id}`
        ),

    //my-api
    getMyApis: () => http.get<MyApiResType>(PERSONAL_ENDPOINT.MY_APIS),

    //delete my-api
    deleteMyApi: (id: string) =>
        http.delete<DeleteMyApiResType>(
            `${API_SERVICE_ENDPOINT.DELETE_API_SERVICE}/${id}`
        ),
    //my-node-tier
    getMyNodes: () => http.get<MyNodeResType>(`${PERSONAL_ENDPOINT.MY_NODE}`),

    //refund node:
    refundNode: (nodeId: string) =>
        http.put<RefundNodeResType>(
            `${TRANSACTION_ENDPOINT.REFUND_NODE}/${nodeId}`,
            {}
        ),

    renewNode: (body: RenewBodyType) =>
        http.put<RenewResType>(`${NODE_ENDPOINT.RENEW_NODE}`, body),
    upgradeTier: (data: UpgradeBodyType) =>
        http.put<UpgradeTierResType>(
            `${TRANSACTION_ENDPOINT.UPGRADE_TIER}/${data.nodeId}?newTierId=${data.newTierId}`,
            {}
        ),
    //get resource-quota
    getResourceQuota: (nodeId: string) =>
        http.get<ResourceQuotaResType>(K8S_ENDPOINT.GET_RESOURCE_QUOTA(nodeId)),
    //get resource usage
    getResourceUsage: (nodeId: string) =>
        http.get<ResourceUsageResType>(K8S_ENDPOINT.GET_RESOURCE_USAGE(nodeId)),
    //getPod
    getPods: (nodeId: string, apiId: string) =>
        http.get<PodResType>(K8S_ENDPOINT.GET_PODS(nodeId, apiId)),

    //get pods logs
    getPodLogs: (nodeId: string, podName: string, containerName?: string) =>
        http.get<PodLogsResType>(
            K8S_ENDPOINT.GET_POD_LOGS(nodeId, podName, containerName ?? '')
        ),

    //add-demo-node
    addDemoNode: (apiId: string, tierId: string, interval: string) =>
        http.post<AddDemoNodeResType>(`${API_SERVICE_ENDPOINT.ADD_DEMO_NODE}`, {
            apiId: apiId,
            tierId: tierId,
            interval: interval,
        }),

    //Stripe
    createCheckoutSession: (tierId: string, apiId: string, interval: string) =>
        http.post<CheckoutSchemaResType>(
            `${STRIPE_ENDPOINT.CREATE_CHECKOUT_SESSION}`,
            {
                tierId: tierId,
                apiId: apiId,
                interval: interval,
            }
        ),

    //get transaction
    getMyTransaction: () =>
        http.get<Transaction>(TRANSACTION_ENDPOINT.GET_MY_TRANSACTION),

    // delete namespace
    deleteNamespace: (nodeName: string) =>
        http.delete<DeleteNamespaceResType>(
            `${K8S_ENDPOINT.DELETE_NAMESPACE}/${nodeName}`
        ),

    //check nodes-request
    checkNodesRequest: (nodeId: string, timeRange: string) =>
        http.get<{ nodeId: string; totalRequests: number }>(
            METRICS_ENDPOINT.CHECK_NODES_REQUEST(nodeId, timeRange)
        ),
    getProviderCommissions: (timeRange: string) =>
        http.get<{
            providerCommissions: {
                providerId: string;
                commissionAmount: number;
            };
        }>(`${METRICS_ENDPOINT.PROVIDER_COMMISSIONS}?timeRange=${timeRange}`),

    extractEnvVars: (body: string) =>
        http.post<ExtractEnvVarsResType>(
            DOCKER_COMPOSE_ENDPOINT.EXTRACT_ENV_VARS,
            body
        ),
    regenApiKey: (nodeId: string) =>
        http.post<RegenApiKeyResType>(
            `${API_KEY.REGEN_API_KEY}?nodeId=${nodeId}`,
            {}
        ),
    reDeploy: (body: ReDeployBodyType) =>
        http.post<ReDeployResType>(`${K8S_ENDPOINT.RE_DEPLOY}`, body),
};
