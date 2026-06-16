// lib/validations/auth.ts

import { z } from "zod";

export const loginSchema = z.object({
    email: z.string()
        .min(1, "Email is required")
        .email("Invalid email format"),

    password: z.string()
        .min(1, "Password is required")
        .min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z.object({
    username: z.string()
        .min(3, "Username must be at least 3 characters")
        .max(20, "Username too long")
        .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, underscore allowed"),

    email: z.string()
        .min(1, "Email is required")
        .email("Invalid email format")
        .toLowerCase(),

    password: z.string()
        .min(8, "Minimum 8 characters")
        .regex(/[A-Z]/, "Must have one uppercase letter")
        .regex(/[0-9]/, "Must have one number")
        .regex(/[^a-zA-Z0-9]/, "Must have one special character"),


})

// Extract the type so you can use it anywhere
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;