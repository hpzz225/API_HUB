import { z } from 'zod';

export const checkoutSchemaRes = z.object({
    success: z.boolean(),
    data: z.string(),
    message: z.string(),
    statusCode: z.number(),
});

export type CheckoutSchemaResType = z.infer<typeof checkoutSchemaRes>;
