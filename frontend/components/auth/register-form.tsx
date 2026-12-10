import Button from "../ui/button"
import Link from "next/link"
import Input from "@/components/form/input"

const RegisterForm = () => {
    return (
        <form className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-5">
                <Input label="Name" placeholder="John" />

                <Input label="Surname" placeholder="Doe" />
            </div>

            <Input label="E-mail address" type="email" placeholder="john@doe.com" />

            <Input label="Password" type="password" />

            <Input label="Repeat password" type="password" />

            <Button className="w-full mt-2">
                Register
            </Button>

            <p className="text-text-muted text-sm mt-4">
                Already have an account? {" "}

                <Link href="/login" className="underline">
                    Log in!
                </Link>
            </p>
        </form>
    )
}

export default RegisterForm