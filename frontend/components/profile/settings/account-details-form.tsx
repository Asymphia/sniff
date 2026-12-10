import Input from "@/components/form/input"
import Button from "@/components/ui/button"

const AccountDetailsForm = () => {
    return (
        <form className="space-y-5">
            <div className="grid grid-cols-2 gap-5">
                <Input label="Name" type="text" placeholder="John" />

                <Input label="Surname" type="text" placeholder="Doe" />
            </div>

            <Input label="E-mail address" type="email" placeholder="john@doe.com" />

            <Button className="mt-8">
                Save changes
            </Button>
        </form>
    )
}

export default AccountDetailsForm