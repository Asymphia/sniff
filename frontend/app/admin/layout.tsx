import { ReactNode } from "react"
import { getCurrentUser } from "@/lib/auth/session"
import { redirect } from "next/navigation"

const AdminLayout = async ({ children }: { children: ReactNode }) => {
    const user = await getCurrentUser()

    if (!user) {
        redirect("/")
    }

    const isAdmin = user.role === "ADMIN"

    if(!isAdmin) {
        redirect("/")
    }

    return (
        <>
            { children }
        </>
    )
}

export default AdminLayout