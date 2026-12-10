import Input from "@/components/form/input"
import Button from "@/components/ui/button"

const PasswordForm = () => {
    return (
        <form>
            <Input label="Old password" type="password" />

            <div className="grid grid-cols-2 gap-5 mt-5">
                <Input label="New password" type="password" />

                <Input label="Repeat new password" type="password" />
            </div>

            <Button className="mt-8">
                Save changes
            </Button>
        </form>
    )
}

export default PasswordForm