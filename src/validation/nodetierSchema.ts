import { string, z } from 'zod';

export const ApiConfigSchema = z.object({
    apiId: z.string(),
    apiKey: z.string(),
    environmentVariables: z.array(z.any()),
    id: z.string(),
    replicaNumber: z.string(),
    resourceLabels: z.array(z.string()),
    subdomain: z.array(z.string()),
});

export type ApiConfigType = z.infer<typeof ApiConfigSchema>;

export const NodeStatus = ['Active', 'Inactive', 'Removed'] as const;

export type NodeStatusType = (typeof NodeStatus)[number];
export const NodeStatusSchema = z.enum(NodeStatus);
export const NodeSchema = z.object({
    ownerId: z.string(),
    name: z.string(),
    nodeTierId: z.string(),
    outdateAt: z.string(),
    state: NodeStatusSchema,
    apiId: z.string(),
    subdomains: z.array(z.string()),
    apiKey: z.string(),
    replicaNumber: z.string(),
    environmentVariables: z.record(z.string(), z.string()),
    resourceLabels: z.array(z.string()),
    lastTransactionId: z.string(),
    interval: z.string(),
    id: z.string(),
    updatedAt: z.string(),
    isDeleted: z.boolean(),
    createdAt: z.string(),
});
export type NodeSchemaType = z.infer<typeof NodeSchema>;

//resource-quota response
const limitsCpu = 'limits.cpu';
const limitsMemory = 'limits.memory';
const requestsCpu = 'requests.cpu';
const requestsMemory = 'requests.memory';
const resourceQuotaSchema = z.object({
    namespace: z.string(),
    hardLimits: z.object({
        [limitsCpu]: z.string(),
        [limitsMemory]: z.string(),
        pods: z.string(),
        [requestsCpu]: z.string(),
        [requestsMemory]: z.string(),
    }),
    usedResources: z.object({
        [limitsCpu]: z.string(),
        [limitsMemory]: z.string(),
        pods: z.string(),
        [requestsCpu]: z.string(),
        [requestsMemory]: z.string(),
    }),
    creationTimestamp: z.string(),
    status: z.string(),
});
export type ResourceQuotaSchemaType = z.infer<typeof resourceQuotaSchema>;
export const ResourceQuotaRes = z.object({
    success: z.boolean(),
    data: resourceQuotaSchema,
    message: z.string(),
    statusCode: z.number(),
});
export type ResourceQuotaResType = z.infer<typeof ResourceQuotaRes>;
//Resource Usage schema
export const ResourceUsageSchema = z.object({
    namespace: z.string(),
    totalCpuMillicores: z.number(),
    totalMemoryMiB: z.number(),
    retrievedAt: z.string(),
});

export type ResourceUsageSchemaType = z.infer<typeof ResourceUsageSchema>;
//resourceUsage response
export const ResourceUsageRes = z.object({
    success: z.boolean(),
    data: ResourceUsageSchema,
    message: z.string(),
    statusCode: z.number(),
});

export type ResourceUsageResType = z.infer<typeof ResourceUsageRes>;

//pod
export const PodSchema = z.object({
    name: z.string(),
    status: z.string(),
    logs: z.string().optional(),
});

export type PodSchemaType = z.infer<typeof PodSchema>;
//pod response
export const PodRes = z.object({
    success: z.boolean(),
    data: z.array(z.string()),
    message: z.string(),
    statusCode: z.number(),
});

export type PodResType = z.infer<typeof PodRes>;

//pod logs response

export const PodLogsRes = z.object({
    success: z.boolean(),
    data: z.object({
        nodeId: z.string(),
        apiId: z.string(),
        namespace: z.string(),
        podName: z.string(),
        containerName: z.string().nullable(),
        logs: z.string(),
        retrievedAt: z.string(),
    }),
    message: z.string(),
    statusCode: z.number(),
});

export type PodLogsResType = z.infer<typeof PodLogsRes>;
export const PriceSchema = z.object({
    amount: z.number(),
    interval: z.string(),
});
export type PriceSchemaType = z.infer<typeof PriceSchema>;
export const NodeTierSchema = z.object({
    id: z.string(),
    name: z.string(),
    tierValue: z.number(),
    prices: z.array(PriceSchema),
    forProvider: z.boolean(),
    description: z.string(),
    requestsCpu: z.string(),
    requestsMemory: z.string(),
    limitsCpu: z.string(),
    limitsMemory: z.string(),
    maxPod: z.string(),
});

export type NodeTierSchemaType = z.infer<typeof NodeTierSchema>;

//all node tier response
export const NodeTiersRes = z.object({
    success: z.boolean(),
    data: z.array(NodeTierSchema),
    message: z.string(),
    statusCode: z.number(),
});

export type NodeTiersResType = z.infer<typeof NodeTiersRes>;

//single node tier response
export const NodeTierRes = z.object({
    success: z.boolean(),
    data: NodeTierSchema,
    message: z.string(),
    statusCode: z.number(),
});

export type NodeTierResType = z.infer<typeof NodeTierRes>;
export const NodeTiersHistoryItemSchema = z.object({
    applyFrom: z.string(),
    tiers: z.array(NodeTierSchema),
    notes: z.string(),
    id: z.string(),
    updatedAt: z.string(),
    isDeleted: z.boolean(),
    createdAt: z.string(),
});
export type NodeTiersHistoryItemSchemaType = z.infer<
    typeof NodeTiersHistoryItemSchema
>;
//get node tier history
export const NodeTiersHistoryRes = z.object({
    success: z.boolean(),
    data: z.array(NodeTiersHistoryItemSchema),
    message: z.string(),
    statusCode: z.number(),
});

export type NodeTiersHistoryResType = z.infer<typeof NodeTiersHistoryRes>;
//get my node
export const MyNodeRes = z.object({
    success: z.boolean(),
    data: z.array(NodeSchema),
    message: z.string(),
    statusCode: z.number(),
});

export type MyNodeResType = z.infer<typeof MyNodeRes>;

//add-demo-node response
export const AddDemoNodeRes = z.object({
    success: z.boolean(),
    data: z.string(),
    message: z.string(),
    statusCode: z.number(),
});

export type AddDemoNodeResType = z.infer<typeof AddDemoNodeRes>;

//delete namespace
export const DeleteNamespaceRes = z.object({
    success: z.boolean(),
    message: z.string(),
});
export type DeleteNamespaceResType = z.infer<typeof DeleteNamespaceRes>;
//deploy api body
export const DeployApiBody = z.object({
    apiId: z.string(),
    nodeId: z.string(),
});

export type DeployApiBodyType = z.infer<typeof DeployApiBody>;

//deploy api response
export const DeployApiRes = z.object({
    success: z.boolean(),
    data: z.any(),
    message: z.string(),
    statusCode: z.number(),
});

//refund node response
export const RefundNodeRes = z.object({
    success: z.boolean(),
    data: z.any(),
    message: z.string(),
    statusCode: z.number(),
});

export type RefundNodeResType = z.infer<typeof RefundNodeRes>;

// upgrade tier
export const UpgradeBody = z.object({
    nodeId: z.string(),
    newTierId: z.string(),
});
export type UpgradeBodyType = z.infer<typeof UpgradeBody>;
export const UpgradeTierRes = z.object({
    success: z.boolean(),
    data: string(),
    message: z.string(),
    statusCode: z.number(),
});

export type UpgradeTierResType = z.infer<typeof UpgradeTierRes>;

//renew body
export const RenewBody = z.object({
    nodeId: z.string(),
    tierId: z.string(),
    interval: z.string(),
});
export type RenewBodyType = z.infer<typeof RenewBody>;

//renew response type
export const RenewRes = z.object({
    success: z.boolean(),
    data: z.string(),
    message: z.string(),
    statusCode: z.number(),
});
export type RenewResType = z.infer<typeof RenewRes>;

//regen api key response
export const RegenApiKeyRes = z.object({
    success: z.boolean(),
    data: z.string(),
    message: z.string(),
    statusCode: z.number(),
});
export type RegenApiKeyResType = z.infer<typeof RegenApiKeyRes>;

//redeploy body
export const ReDeployBody = z.object({
    nodeId: z.string(),
    envList: z.record(z.string(), z.string()).optional(),
});
export type ReDeployBodyType = z.infer<typeof ReDeployBody>;

//redeploy response
export const ReDeployRes = z.object({
    success: z.boolean(),
    data: z.string(),
    message: z.string(),
    statusCode: z.number(),
});
export type ReDeployResType = z.infer<typeof ReDeployRes>;
