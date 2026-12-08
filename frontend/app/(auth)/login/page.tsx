import LoginForm from "@/components/auth/login-form"

const LoginPage = () => {
    return (
        <div className="space-y-18">
            <h1 className="text-9xl">
                Log in
            </h1>

            <LoginForm />
        </div>
    )
}

export default LoginPage