import { ReactNode } from "react"
import CurrentUser from "@/components/profile/current-user"
import ProfileCardGrid from "@/components/profile/profile-card-grid"
import Tabs from "@/components/profile/tabs"

const ProfileLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="my-32 container space-y-14">
            <CurrentUser />

            <ProfileCardGrid />

            <Tabs />
        </div>
    )
}

export default ProfileLayout