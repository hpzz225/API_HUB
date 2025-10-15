import { z } from 'zod';
import { AccountSchema } from './accountSchema';

export const RegisterBody = z
    .object({
        username: z
            .string()
            .trim()
            .min(2, { message: 'Username must be at least 2 characters' })
            .max(256, {
                message: 'Username must not exceed 256 characters',
            }),
        fullName: z
            .string()
            .trim()
            .min(2, { message: 'Full name must be at least 2 characters' })
            .max(256, {
                message: 'Full name must not exceed 256 characters',
            }),
        email: z.string().email({ message: 'Invalid email format' }),
        password: z
            .string()
            .min(6, { message: 'Password must be at least 6 characters' })
            .max(256, {
                message: 'Password must not exceed 256 characters',
            }),
        confirmPassword: z
            .string()
            .min(6, { message: 'Password must be at least 6 characters' })
            .max(256, {
                message: 'Password must not exceed 256 characters',
            })
            .optional(),
    })
    .strict()
    .superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Password and confirm password do not match',
                path: ['confirmPassword'],
            });
        }
    });
export type RegisterFormData = z.infer<typeof RegisterBody>;
export const RegisterRes = z.object({
    data: z.null(),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});
export type RegisterResType = z.TypeOf<typeof RegisterRes>;

export const LoginBody = z.object({
    email: z.string().email({ message: 'Invalid email format' }),
    password: z
        .string()
        .min(6, { message: 'Password must be at least 6 characters' }),
});

export type LoginFormData = z.infer<typeof LoginBody>;

export const LoginRes = z.object({
    data: z.object({
        token: z.string(),

        user: AccountSchema,
    }),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});
export type LoginResType = z.infer<typeof LoginRes>;

//verify email
export const VerifyEmailBody = z.object({
    code: z.string().length(6),
    email: z.string().email('Invalid email address'),
});
export type VerifyEmailFormData = z.infer<typeof VerifyEmailBody>;

export const VerifyEmailRes = z.object({
    data: z.null(),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});

export type VerifyEmailResType = z.TypeOf<typeof VerifyEmailRes>;
// Forgot Password
export const ForgotPasswordBody = z.object({
    email: z.string().email('Invalid email address'),
});
export type ForgotPasswordFormData = z.infer<typeof ForgotPasswordBody>;
export const ForgotPasswordRes = z.object({
    data: z.object({
        userId: z.string(),
        username: z.string(),
        email: z.string(),
        role: z.string(),
        fullName: z.string(),
        profilePictureUrl: z.string().nullable(),
        address: z.string().nullable(),
        createdAt: z.string(),
        lastLoginAt: z.string().nullable(),
        isAllowedToSubmitAPI: z.boolean(),
        isVerified: z.boolean(),
    }),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});
export type ForgotPasswordResType = z.TypeOf<typeof ForgotPasswordRes>;
// Reset Password

// export const ResetPasswordApiBody = z.object({
//     userId: z.string(),
//     recoveryCode: z.string().length(6),
//     newPassword: z.string().min(6),
// });
// export type ResetPasswordApiPayload = z.infer<typeof ResetPasswordApiBody>;
export const ResetPasswordApiBody = z.object({
    email: z
        .string()
        .email('Invalid email address')
        .nonempty('Email is required.'),
    recoveryCode: z
        .string()
        .length(6, 'Recovery code must be 6 digits')
        .regex(/^\d+$/, 'Recovery code must be numeric'),
    newPassword: z
        .string()
        .min(6, 'Password must be at least 6 characters')
        .max(50, 'Password must not exceed 50 characters'),
});
export type ResetPasswordApiPayload = z.infer<typeof ResetPasswordApiBody>;
export const ResetPasswordBody = z
    .object({
        email: z
            .string()
            .email('Invalid email address')
            .nonempty('Email is required.'),
        recoveryCode: z
            .string()
            .length(6, 'Recovery code must be 6 digits')
            .regex(/^\d+$/, 'Recovery code must be a number'),
        newPassword: z
            .string()
            .min(6, 'Password must be at least 6 characters')
            .max(50, 'Password must not exceed 50 characters'),
        confirmPassword: z.string(),
    })
    .superRefine((data, ctx) => {
        if (data.newPassword !== data.confirmPassword) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'newPassword and confirm password do not match',
                path: ['confirmPassword'],
            });
        }
    });
export type ResetPasswordFormData = z.infer<typeof ResetPasswordBody>;
export const ResetPasswordRes = z.object({
    data: z
        .object({
            email: z.string(),
            recoveryCode: z.string(),
            newPassword: z.string(),
        })
        .nullable(),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});
export type ResetPasswordResType = z.infer<typeof ResetPasswordRes>;
// export const ResetPasswordRes = z.object({
//     data: z.null(),
//     message: z.string(),
//     statusCode: z.number(),
//     success: z.boolean(),
// });
// export type ResetPasswordResType = z.TypeOf<typeof ResetPasswordRes>;

//resend verify code

export const ResendVerifyCodeBody = z.object({
    email: z.string().email('Invalid email address'),
});
export type ResendVerifyCodeFormData = z.infer<typeof ResendVerifyCodeBody>;
export const ResendVerifyCodeRes = z.object({
    data: z.null(),
    message: z.string(),
    statusCode: z.number(),
    success: z.boolean(),
});

export type ResendVerifyCodeResType = z.TypeOf<typeof ResendVerifyCodeRes>;

export const RefreshTokenRes = z.object({
    success: z.boolean(),
    data: z.object({
        accessToken: z.string(),
    }),
    message: z.string(),
    statusCode: z.number(),
});

export type RefreshTokenResType = z.TypeOf<typeof RefreshTokenRes>;
export const LogoutRes = z.object({
    data: z.null(),
    success: z.boolean(),
    message: z.string(),
    statusCode: z.number(),
});
export type LogoutResType = z.TypeOf<typeof LogoutRes>;
