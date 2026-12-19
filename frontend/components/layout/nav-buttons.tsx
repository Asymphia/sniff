import Button from "@/components/ui/button"
import Link from "next/link"
import { getCurrentUser } from "@/lib/auth/session"
import LogoutButton from "@/components/layout/logout-button"

const NavButtons = async () => {
    const user = await getCurrentUser()

    let children = (
        <>
            <Link href="/login" className="text-text-muted p-2">
                Log in
            </Link>

            <Link href="/register">
                <Button size="small">
                    Join
                </Button>
            </Link>
        </>
    )

    if (user) {
        children = (
            <>
                <Link href="/profile" className="text-text-muted px-2">
                    Profile
                </Link>

                <Link href="/profile/settings" className="text-text-muted px-2 mr-3">
                    Settings
                </Link>

                <LogoutButton />
            </>
        )
    }

    return (
        <div className="flex items-center gap-3 ml-auto">
            { children }
        </div>
    )
}

export default NavButtons