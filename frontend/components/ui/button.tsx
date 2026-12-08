"use client"

import { ReactNode } from "react"

interface ButtonProps {
    children: ReactNode
    size?: "small" | "big"
    onClick?: () => void
    className?: string
}

const Button = ({ children, size="big", onClick, className="" }: ButtonProps) => {
    return (
        <button
            className={`border border-primary bg-primary text-background rounded-full leading-tight
                ${ size === "small" ? "px-6 py-1.5 pb-2" : "px-7 py-3 pb-3.5" } ${ className }`}
            onClick={ onClick }
        >
            { children }
        </button>
    )
}

export default Button