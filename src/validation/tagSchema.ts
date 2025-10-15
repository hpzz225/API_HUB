import { z } from 'zod';

export const TagSchema = z.object({
    id: z.string(),
    tagName: z.string(),
    description: z.string(),
    updatedAt: z.string(),
    createdAt: z.string(),
    isDeleted: z.boolean(),
});

export type TagSchemaType = z.infer<typeof TagSchema>;

export const TagRes = z.object({
    data: z.array(TagSchema),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});

export type TagResType = z.infer<typeof TagRes>;

//tag detail response
export const TagDetailRes = z.object({
    data: TagSchema,
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});

export type TagDetailResType = z.infer<typeof TagDetailRes>;
