"use client"

import { ReactNode } from "react"

interface ButtonProps {
    children: ReactNode
    size?: "small" | "big"
    onClick?: () => void
    className?: string
    style?: "primary" | "secondary"
    type?: "submit" | "button"
    disabled?: boolean
}

const Button = ({ children, size="big", onClick, className="", style="primary", type="button", disabled=false }: ButtonProps) => {
    const styles = style === "primary" ? "bg-primary text-background border-primary" : "bg-background text-primary border-border"

    return (
        <button
            className={`border rounded-full leading-tight ${ styles }
                ${ size === "small" ? "px-6 py-1.5 pb-2" : "px-7 py-3 pb-3.5" } ${ className }`}
            onClick={ onClick }
            type={ type }
            disabled={ disabled }
        >
            { children }
        </button>
    )
}

export default Button