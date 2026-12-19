import { z } from "zod"

const email = z.string()
    .trim()
    .min(1, "Email is required")
    .pipe(z.email("Enter valid email address"))

const password = z.string()
    .min(8, "Use at least 8 characters")
    .max(128, "Use at most 128 characters")

export const loginSchema = z.object({
    email: email,
    password: z.string().min(1, "Password is required")
})

export const registerSchema = z.object({
    firstName: z.string().trim().min(2, "First name is required").max(50, "First name is too long"),
    lastName: z.string().trim().min(2, "Last name is required").max(50, "Last name is too long"),
    email: email,
    password: password,
    confirmPassword: z.string().min(1, "Repeat your password")
}).refine(data => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords don't match"
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>