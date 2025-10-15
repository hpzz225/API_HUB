import { z } from 'zod';
import { ApiSchema } from './apiSchema';

//repository
export const RepositorySchema = z.object({
    id: z.number(),
    name: z.string(),
    full_name: z.string(),
    description: z.string().nullable(),
    clone_url: z.string().url(),
    default_branch: z.string(),
    private: z.boolean(),
    owner: z.object({
        id: z.number(),
        login: z.string(),
        avatar_url: z.string().url(),
        html_url: z.string().url(),
    }),
});

export type RepositoryType = z.infer<typeof RepositorySchema>;

//logingithub repositories
export const LoginGitHubRes = z.object({
    data: z.string().url(),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});
export type LoginGitHubResType = z.infer<typeof LoginGitHubRes>;

//callbackResponse
export const AuthCallbackRes = z.object({
    data: z.array(RepositorySchema),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});

export type AuthCallbackResType = z.infer<typeof AuthCallbackRes>;

//get-branches
export const BranchesRes = z.object({
    data: z.array(z.string()),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});
export type BranchesResType = z.infer<typeof BranchesRes>;
//fetch repo body
export const FetchRepoFilesBody = z.object({
    fullName: z
        .string()
        .refine(
            (val) => RepositorySchema.shape.full_name.safeParse(val).success,
            {
                message: 'Invalid repository name',
            }
        ),
    branch: z.string(),
    dockerComposeFilePath: z.string().optional().default('docker-compose.yml'),
    accessToken: z.string(),
});

export type FetchRepoFilesBodyType = z.infer<typeof FetchRepoFilesBody>;

//fetch repo response
// export const ConvertedComposeItemSchema = z.object({
//     serviceName: z.string(),
//     isDatabase: z.boolean(),
//     suffix: z.string().min(1, 'Suffix is required'),
//     baseImage: z.string(),
// });
export const ConvertedComposeItemSchema = z
    .object({
        serviceName: z.string(),
        isDatabase: z.boolean(),
        baseImage: z.string(),
        suffix: z
            .string()
            .optional()
            .refine((val) => !val || val.startsWith('/'), {
                message: 'Suffix must start with a forward slash (/)',
            }),
    })
    .superRefine((data, ctx) => {
        // Nếu không phải database, suffix là bắt buộc và phải đúng định dạng
        if (!data.isDatabase) {
            if (!data.suffix) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: 'Suffix is required for non-database services',
                    path: ['suffix'],
                });
            } else if (!data.suffix.startsWith('/')) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: 'Suffix must start with a forward slash (/)',
                    path: ['suffix'],
                });
            }
        }
    });
export type ConvertedComposeItemSchemaType = z.infer<
    typeof ConvertedComposeItemSchema
>;
export const FetchRepoFilesRes = z.object({
    success: z.boolean(),
    data: z.object({
        dockerCompose: z.string(),
        documentation: z.string(),
        convertedCompose: z.array(ConvertedComposeItemSchema),
    }),
    message: z.string(),
    statusCode: z.number(),
});

export type FetchRepoFilesResType = z.infer<typeof FetchRepoFilesRes>;
//submit api body

export const EnvironmentVariableSchema = z.object({
    key: z.string().min(1, 'Key is required'),
    value: z.string().min(1, 'Value is required'),
});
export const SubmitApiBody = z.object({
    id: z.string().optional(),
    name: z.string().min(1, 'Name is required'),
    logoUrl: z.string().url('Logo is required and must be valid'),

    githubRepo: z.string().min(1, 'GitHub repository is required'),
    branch: z.string().min(1, 'Branch is required'),
    description: z.string().min(1, 'Description is required'),
    dockerCompose: z
        .string()
        .min(1, 'Docker Compose configuration is required'),
    documentation: z.string().min(1, 'Documentation is required'),
    categoryId: z.string().min(1, 'Category is required'),
    tagIds: z.array(z.string().min(1)).min(1, 'At least one tag is required'),

    convertedCompose: z
        .array(ConvertedComposeItemSchema)
        .min(1, 'At least one service is required')
        .default([]),

    environmentVariables: z
        .record(z.string(), z.string())
        .optional()
        .default({}),
});

export type SubmitApiBodyType = z.infer<typeof SubmitApiBody>;

// submit api response
export const SubmitApiRes = z.object({
    message: z.string(),
    data: ApiSchema,
    success: z.boolean(),
    statusCode: z.number(),
});

export type SubmitApiResType = z.infer<typeof SubmitApiRes>;

//extract env vars response
export const ExtractEnvVarsRes = z.object({
    success: z.boolean(),
    statusCode: z.number(),
    message: z.string(),
    data: z.record(z.string()),
});
export type ExtractEnvVarsResType = z.infer<typeof ExtractEnvVarsRes>;
