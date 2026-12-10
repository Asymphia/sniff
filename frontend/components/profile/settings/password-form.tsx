import Input from "@/components/form/input"
import Button from "@/components/ui/button"

const PasswordForm = () => {
    return (
        <form className="flex flex-col gap-7">
            <Input label="Old password" type="password" />

            <div className="grid grid-cols-2 gap-7">
                <Input label="New password" type="password" />

                <Input label="Repeat new password" type="password" />
            </div>

            <Button className="mt-1 w-fit">
                Save changes
            </Button>
        </form>
    )
}

export default PasswordForm