import { z } from 'zod';

// Zod schemas for API and UI types
export const TicketResponseSchema = z.object({
    id: z.string(),
    responderId: z.string(),
    message: z.string(),
    createdAt: z.string(),
});

export const ApiTicketSchema = z.object({
    clientId: z.string(),
    staffId: z.string(),
    providerIds: z.array(z.string()).default([]),
    relatedServiceIds: z.array(z.string()).default([]),
    subject: z.string().optional().default(''),
    message: z.string().optional().default(''),
    state: z.enum(['Open', 'InProgress', 'Escalated', 'Resolved']),
    supportTicketResponses: z
        .array(TicketResponseSchema)
        .optional()
        .default([]),
    responseCount: z.number().optional(),
    id: z.string(),
    updatedAt: z.string(),
    isDeleted: z.boolean().optional(),
    createdAt: z.string(),
});

export const ApiServiceSchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string().optional(),
    ownerId: z.string(),
    ownerName: z.string().optional(),
});

export const MessageSchema = z.object({
    id: z.string(),
    content: z.string(),
    sender: z.object({
        name: z.string(),
        role: z.enum(['client', 'staff', 'provider']),
        avatar: z.string().optional(),
    }),
    timestamp: z.string(),
    responderId: z.string().optional(),
});

export const TicketSchema = z.object({
    id: z.string(),
    subject: z.string(),
    description: z.string(),
    status: z.enum(['open', 'in-progress', 'escalated', 'resolved']),
    client: z.object({
        name: z.string(),
        email: z.string(),
        avatar: z.string().optional(),
    }),
    createdAt: z.string(),
    updatedAt: z.string(),
    messages: z.array(MessageSchema),
    services: z.array(
        z.object({
            id: z.string(),
            name: z.string(),
        })
    ),
    clientId: z.string(),
    staffId: z.string(),
    providerIds: z.array(z.string()),
    relatedServiceIds: z.array(z.string()),
});

export const ProviderSchema = z.object({
    id: z.string(),
    name: z.string(),
    email: z.string().optional(),
});

export const CreateTicketRequestSchema = z.object({
    header: z.string(),
    message: z.string(),
});

export const ApiResponseSchema = z.object({
    success: z.boolean(),
    data: z.any(),
    message: z.string(),
    statusCode: z.number().optional(),
});

export const SupportTicketSignalRResponseDTOSchema = z.object({
    message: z.string(),
    supportTicketId: z.string(),
    userId: z.string().optional(),
    role: z.string().optional(),
});
export const UserSchema = z.object({
    id: z.string(),
    username: z.string(),
    email: z.string(),
    role: z.string(),
});
export const AssignmentResultSchema = z.object({
    ticketId: z.string(),
    success: z.boolean(),
    error: z.string().optional(),
});

const SupportTicketSchema = z.object({
    id: z.string(),
    clientId: z.string(),
    staffId: z.string().nullable(),
    providerId: z.string().nullable(),
    relatedServiceId: z.string(),
    subject: z.string(),
    message: z.string(),
    state: z.string(),
    responseCount: z.number(),
    updatedAt: z.string(),
    isDeleted: z.boolean(),
    createdAt: z.string(),
});

export const SupportTicketResponseSchema = SupportTicketSchema.extend({
    value: z.any(),
});
// Type definitions from Zod schemas
export type SupportTicketResponse = z.infer<typeof SupportTicketResponseSchema>;
export type UserTicket = z.infer<typeof UserSchema>;
export type AssignmentResult = z.infer<typeof AssignmentResultSchema>;
export type ApiResponse<T> = z.infer<typeof ApiResponseSchema> & { data: T };
export type ApiTicket = z.infer<typeof ApiTicketSchema>;
export type ApiService = z.infer<typeof ApiServiceSchema>;
export type Message = z.infer<typeof MessageSchema>;
export type Ticket = z.infer<typeof TicketSchema>;
export type Provider = z.infer<typeof ProviderSchema>;
export type CreateTicketRequest = z.infer<typeof CreateTicketRequestSchema>;
export type SupportTicketSignalRResponseDTO = z.infer<
    typeof SupportTicketSignalRResponseDTOSchema
>;
