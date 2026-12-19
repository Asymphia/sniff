import { ReactNode } from "react"
import ProfileCardGrid from "@/components/profile/profile-card-grid"
import Tabs from "@/components/profile/tabs"
import PageHeader from "@/components/ui/page-header"
import { getCurrentUser } from "@/lib/auth/session"
import { redirect } from "next/navigation"
import { formatDate } from "@/lib/date-helper"

const ProfileLayout = async ({ children }: { children: ReactNode }) => {
    const user = await getCurrentUser()

    if (!user) {
        redirect("/login")
    }

    return (
        <div className="my-32 container space-y-14">
            <PageHeader
                header={`${ user.firstName } ${ user.lastName }`}
                description={`${ user.email }, member since ${ formatDate(user.createdAt) }`}
            />

            <ProfileCardGrid />

            <Tabs />

            { children }
        </div>
    )
}

export default ProfileLayout