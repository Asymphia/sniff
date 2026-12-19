"use client"

import Link from "next/link"
import Input from "@/components/form/input"
import { useActionState, useEffect } from "react"
import { FormState, registerAction } from "@/lib/auth/auth-actions"
import { useRouter } from "next/navigation"
import SubmitButton from "@/components/form/submit-button"
import ErrorMessage from "@/components/form/error-message"

const initialState: FormState = {}

const RegisterForm = () => {
    const router = useRouter()
    const [state, formAction] = useActionState(registerAction, initialState)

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

            <div className="grid grid-cols-2 gap-5">
                <Input
                    label="First name"
                    placeholder="John"
                    name="firstName"
                    defaultValue={ state.values?.firstName }
                    error={ state.errors?.firstName?.[0] }
                />

                <Input
                    label="Last name"
                    placeholder="Doe"
                    name="lastName"
                    defaultValue={ state.values?.lastName }
                    error={ state.errors?.lastName?.[0] }
                />
            </div>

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

            <Input
                label="Repeat password"
                type="password"
                name="confirmPassword"
                error={state.errors?.confirmPassword?.[0]}
            />

            <SubmitButton className="w-full mt-2" pendingText="Creating account...">
                Register
            </SubmitButton>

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