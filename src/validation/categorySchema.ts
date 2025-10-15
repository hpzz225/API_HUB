import { z } from 'zod';

//category
export const CategorySchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string().nullable(),
    createdAt: z.string(),
    updatedAt: z.string(),
    isDeleted: z.boolean(),
});

export type CategorySchemaType = z.infer<typeof CategorySchema>;
//get category response
export const CategoryRes = z.object({
    success: z.boolean(),
    data: z.array(CategorySchema),
    message: z.string(),
    statusCode: z.number(),
});
export type CategoryResType = z.infer<typeof CategoryRes>;

//get category detail response

export const CategoryDetailRes = z.object({
    data: CategorySchema,
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});

export type CategoryDetailResType = z.infer<typeof CategoryDetailRes>;
