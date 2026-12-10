import Button from "../ui/button"
import Link from "next/link"
import Input from "@/components/form/input"

const LoginForm = () => {
    return (
        <form className="flex flex-col gap-5">
            <Input label="E-mail address" type="email" placeholder="john@doe.com" />

            <Input label="Password" type="password" />

            <Button className="w-full mt-2">
                Log in
            </Button>

            <p className="text-text-muted text-sm mt-4">
                Don’t have an account? {" "}

                <Link href="/register" className="underline">
                    Create one for free!
                </Link>
            </p>
        </form>
    )
}

export default LoginForm