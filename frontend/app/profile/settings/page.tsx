import SettingsGrid from "@/components/profile/settings/settings-grid"
import AccountDetailsForm from "@/components/profile/settings/account-details-form"
import PasswordForm from "@/components/profile/settings/password-form"

const SettingsPage = () => {
    return (
        <section>
            <SettingsGrid header="Account details" text="First name, last name and email address.">
                <AccountDetailsForm />
            </SettingsGrid>

            <SettingsGrid header="Password" text="Use at least 8 characters." className="border-none">
                <PasswordForm />
            </SettingsGrid>
        </section>
    )
}

export default SettingsPage