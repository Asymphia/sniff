import { ReactNode } from "react"
import ProfileCardGrid from "@/components/profile/profile-card-grid"
import Tabs from "@/components/profile/tabs"
import PageHeader from "@/components/ui/page-header"

const ProfileLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="my-32 container space-y-14">
            <PageHeader
                header="Anna Kowalska"
                description="anna.kowalska@example.com, member since 5 December 2026"
            />

            <ProfileCardGrid />

            <Tabs />

            { children }
        </div>
    )
}

export default ProfileLayout