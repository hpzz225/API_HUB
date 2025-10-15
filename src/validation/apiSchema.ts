import { z } from 'zod';

export const EnvironmentVariableSchema = z.object({
    key: z.string(),
    value: z.string(),
});
export type EnvironmentVariableSchemaType = z.infer<
    typeof EnvironmentVariableSchema
>;
export const ConvertedComposeSchema = z.object({
    baseImage: z.string(),
    isDatabase: z.boolean(),
    serviceName: z.string(),
    suffix: z.string(),
});

export type ConvertedComposeSchemaType = z.infer<typeof ConvertedComposeSchema>;

export const ApiStatus = [
    'Published',
    'Draft',
    'Submitted',
    'UnderReviewed',
    'Rejected',
    'Suspended',
    'Removed',
] as const;

export type ApiStatusType = (typeof ApiStatus)[number];
export const ApiStatusSchema = z.enum(ApiStatus);
export const ApiSchema = z.object({
    id: z.string(),
    name: z.string(),
    logoUrl: z.string(),
    githubRepo: z.string(),
    branch: z.string(),
    dockerCompose: z.string(),
    convertedCompose: z.array(ConvertedComposeSchema),
    description: z.string(),
    documentation: z.string(),
    tags: z.array(z.string()),
    category: z.string(),
    ownerId: z.string(),
    submittedAt: z.string(),
    state: ApiStatusSchema,
    assignedStaff: z.string().nullable(),
    approvalNotes: z.string(),
    demoNodeId: z.string().nullable(),
    // envVariables: z.array(EnvironmentVariableSchema),
    envVariables: z.record(z.string(), z.string()),
    updatedAt: z.string(),
    isDeleted: z.boolean(),
    createdAt: z.string(),
});
export type ApiSchemaType = z.infer<typeof ApiSchema>;

//api response
export const PublishedApiRes = z.object({
    value: z.array(ApiSchema),
});

export type PublishedApiResType = z.infer<typeof PublishedApiRes>;

//api detail schema
export const ApiDetailSchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    category: z.string(),
    tags: z.array(z.string()),
    createdAt: z.string(),
    documentation: z.string(),
    updatedAt: z.string(),
    logoUrl: z.string(),
    githubRepo: z.string(),
    state: ApiStatusSchema,
    submittedAt: z.string(),
    ownerId: z.string(),
    // envVariables: z.array(EnvironmentVariableSchema),
    envVariables: z.record(z.string(), z.string()),
    subdomains: z.array(z.string()),
});

export type ApiDetailSchemaType = z.infer<typeof ApiDetailSchema>;
//get api detail response
export const ApiDetailRes = z.object({
    data: ApiDetailSchema,
    message: z.string(),
    success: z.boolean(),
    statusCode: z.number(),
});

export type ApiDetailResType = z.infer<typeof ApiDetailRes>;

//get my api
export const MyApiRes = z.object({
    success: z.boolean(),
    data: z.array(ApiSchema),
});

export type MyApiResType = z.infer<typeof MyApiRes>;
//get my api detail

export const MyApiDetailRes = z.object({
    data: ApiSchema,
    message: z.string(),
    success: z.boolean(),
    statusCode: z.number(),
});

export type MyApiDetailResType = z.infer<typeof MyApiDetailRes>;

//delete api response
export const DeleteMyApiRes = z.object({
    data: z.null(),
    message: z.string(),
    success: z.boolean(),
    statusCode: z.number(),
});

export type DeleteMyApiResType = z.infer<typeof DeleteMyApiRes>;
