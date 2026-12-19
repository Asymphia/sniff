import { cache } from "react"
import { cookies } from "next/headers"

export type User = {
    id: number
    firstName: string
    lastName: string
    email: string
    role: "USER" | "ADMIN"
    createdAt: string
}

export const getCurrentUser = cache(async (): Promise<User | null> => {
    const cookieStore = await cookies()

    if (cookieStore.getAll().length === 0) {
        return null
    }

    try {
        const res = await fetch(`${ process.env.API_INTERNAL_URL }/me`, {
            headers: { cookie: cookieStore.toString() },
            cache: 'no-store'
        })

        if (!res.ok) {
            return null
        }

        return (await res.json()) as User
    } catch {
        return null
    }
})