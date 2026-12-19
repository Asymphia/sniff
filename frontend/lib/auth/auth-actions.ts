"use server"

import { loginSchema, registerSchema } from "@/lib/auth/auth-schemas"
import { z } from "zod"
import { api, ApiError } from "@/lib/api"
import { redirect } from "next/navigation"

export type FormState = {
    ok?: boolean
    message?: string
    errors?: Partial<Record<string, string[]>>
    values?: Record<string, string>
}

const text = (data: FormData, key: string) => {
    return String(data.get(key) ?? "")
}

export const loginAction = async (_prev: FormState, formData: FormData): Promise<FormState> => {
    const raw = {
        email: text(formData, "email"),
        password: text(formData, "password")
    }

    const values = {
        email: raw.email
    }

    const parsed = loginSchema.safeParse(raw)

    if (!parsed.success) {
        return {
            errors: z.flattenError(parsed.error).fieldErrors,
            values
        }
    }

    try {
        await api("/auth/login", {
            method: "POST",
            body: parsed.data
        })
    } catch (err) {
        if (err instanceof ApiError && err.status === 401) {
            return {
                message: "Invalid email or password",
                values
            }
        }

        if (err instanceof ApiError && err.status === 429) {
            return {
                message: "Too many attempts. Try again in a moment.",
                values
            }
        }

        return {
            message: "Something went wrong. Please try again.",
            values
        }
    }

    return { ok: true }
}

export const registerAction = async (_prev: FormState, formData: FormData): Promise<FormState> => {
    const raw = {
        firstName: text(formData, "firstName"),
        lastName: text(formData, "lastName"),
        email: text(formData, "email"),
        password: text(formData, "password"),
        confirmPassword: text(formData, "confirmPassword")
    }

    const values = {
        firstName: raw.firstName,
        lastName: raw.lastName,
        email: raw.email
    }

    const parsed = registerSchema.safeParse(raw)

    if (!parsed.success) {
        return {
            errors: z.flattenError(parsed.error).fieldErrors,
            values
        }
    }

    const { confirmPassword: _confirm, ...payload } = parsed.data

    try {
        await api("/auth/register", {
            method: "POST",
            body: {
                firstName: payload.firstName,
                lastName: payload.lastName,
                email: payload.email,
                password: payload.password
            }
        })
    } catch (err) {
        if (err instanceof ApiError && err.status === 409) {
            return {
                errors: { email: ["This e-mail is already registered"] },
                values
            }
        }

        if (err instanceof ApiError && err.status === 400) {
            return {
                message: err.message,
                values
            }
        }

        return {
            message: "Something went wrong. Please try again.",
            values
        }
    }

    return { ok: true }
}

export const logoutAction = async () => {
    await api("/auth/logout", {
        method: "POST"
    })

    redirect("/")
}