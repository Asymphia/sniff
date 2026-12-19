"use client"

import Link from "next/link"
import Input from "@/components/form/input"
import { useActionState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { FormState, loginAction } from "@/lib/auth/auth-actions"
import SubmitButton from "@/components/form/submit-button"
import ErrorMessage from "@/components/form/error-message"

const initialState: FormState = {}

const LoginForm = () => {
    const router = useRouter()
    const [state, formAction] = useActionState(loginAction, initialState)

    useEffect(() => {
        if (state.ok) {
            router.replace("/profile")
            router.refresh()
        }
    }, [state.ok, router])

    return (
        <form
            className="flex flex-col gap-5"
            action={ formAction }
            noValidate
        >
            <ErrorMessage error={ state.message } />

            <Input
                label="E-mail address"
                type="email"
                placeholder="john@doe.com"
                name="email"
                defaultValue={ state.values?.email }
                error={ state.errors?.email?.[0] }
            />

            <Input
                label="Password"
                type="password"
                name="password"
                error={ state.errors?.password?.[0] }
            />

            <SubmitButton className="w-full mt-2" pendingText="Logging in...">
                Log in
            </SubmitButton>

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