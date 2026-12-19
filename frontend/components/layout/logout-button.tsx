"use client"

import Button from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useTransition } from "react"

const LogoutButton = () => {
    const router = useRouter()
    const [pending, startTransition] = useTransition()

    const logout = () => {
        startTransition(async () => {
            const res = await fetch("/backend/auth/logout", {
                method: "POST",
            })

            if (!res.ok) return

            router.replace("/")
            router.refresh()
        })
    }

    return (
        <Button size="small" onClick={ logout } disabled={ pending }>
            { pending ? "Logging out..." : "Logout" }
        </Button>
    )
}

export default LogoutButton