import { z } from 'zod';

export const NewsItemSchema = z.object({
    id: z.string(),
    header: z.string(),
    content: z.string(),
    thumbnailUrl: z.string(),
    pinned: z.boolean(),
    state: z.string(),
    publishAt: z.string(),
    updatedAt: z.string(),
    createdAt: z.string(),
    isDeleted: z.boolean(),
});

export type NewsItemSchemaType = z.infer<typeof NewsItemSchema>;

export const NewsItemsRes = z.object({
    value: z.array(NewsItemSchema),
});

export type NewsItemsResType = z.infer<typeof NewsItemsRes>;

//new detail res
export const NewsDetailRes = z.object({
    data: NewsItemSchema,
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});

export type NewsDetailResType = z.infer<typeof NewsDetailRes>;
