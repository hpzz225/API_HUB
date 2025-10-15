import { z } from 'zod';
const addressSchema = z
    .object({
        street: z.string(),
        city: z.string(),
        country: z.string(),
    })
    .nullable();

export const AccountSchema = z.object({
    userId: z.string(),
    username: z.string(),
    email: z.string().email(),
    fullName: z.string(),
    profilePictureUrl: z.string().nullable(),
    role: z.string(),
    createdAt: z.string(),
    isVerified: z.boolean(),
    address: addressSchema,
    stripeAccountId: z.string().nullable(),
    isAllowedToSubmitAPI: z.boolean(),
    lastLoginAt: z.string(),
});

export type AccountSchemaType = z.infer<typeof AccountSchema>;

export const ProfileRes = z.object({
    success: z.boolean(),
    data: AccountSchema,
    message: z.string(),
    statusCode: z.number(),
});

export type ProfileResType = z.infer<typeof ProfileRes>;

// validation/profileSchema.ts
const addressBody = z.object({
    street: z.string().min(1, 'Street is required'),
    city: z.string().min(1, 'City is required'),
    country: z.string().min(1, 'Country is required'),
});

export const ProfileUpdateBody = z.object({
    username: z.string().min(1, 'Username is required'),
    fullName: z.string().min(1, 'Full name is required'),
    address: addressBody,
    profilePictureUrl: z
        .string()
        .url('Profile picture URL is required and must be valid'),
});

export type ProfileUpdateFormData = z.infer<typeof ProfileUpdateBody>;

//update profile response
export const ProfileUpdateRes = z.object({
    success: z.boolean(),
    data: AccountSchema.partial(),
    message: z.string(),
    statusCode: z.number(),
});

export type ProfileUpdateResType = z.infer<typeof ProfileUpdateRes>;
export const StripeRes = z.object({
    success: z.boolean(),
    data: z.string(),
    message: z.string(),
    statusCode: z.number(),
});

export type StripeResType = z.infer<typeof StripeRes>;

export const UserSchema = z.object({
    id: z.string(),
    username: z.string(),
    email: z.string().email(),
    fullName: z.string(),
    role: z.string(),
    profilePictureUrl: z.string().nullable(),
    balance: z.number(),
    address: addressSchema,
    createdAt: z.string(),
    lastLoginAt: z.string(),
    isVerified: z.boolean(),
    isSuspended: z.boolean(),
    tempRecoveryEmail: z.string().nullable(),
    passwordHash: z.string(),
    failedLoginAttempts: z.number(),
    failedRecoveryAttempts: z.number(),
    accountLockTime: z.string().nullable(),
    recoveryLockTime: z.string().nullable(),
    failedLoginTimestamp: z.string().nullable(),
    failedRecoveryTimestamp: z.string().nullable(),
    lastPasswordChangeAt: z.string().nullable(),
    accountDeactivationAt: z.string().nullable(),
    stripeAccountId: z.string().nullable(),
    stripeProviderId: z.string().nullable(),
    githubAccessToken: z.string().nullable(),
});

export type UserSchemaType = z.infer<typeof UserSchema>;
export const UserRes = z.object({
    value: z.array(UserSchema),
});
export type UserResType = z.infer<typeof UserRes>;
