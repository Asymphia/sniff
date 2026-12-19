import Button from "@/components/ui/button"
import { logoutAction } from "@/lib/auth/auth-actions"

const LogoutButton = () => {
    return (
        <form action={ logoutAction }>
            <Button size="small" type="submit">
                Logout
            </Button>
        </form>
    )
}

export default LogoutButton