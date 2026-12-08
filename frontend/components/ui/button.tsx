import { ReactNode } from "react"

interface ButtonProps {
    children: ReactNode
    size?: "small" | "big"
}

const Button = ({ children, size="big" }: ButtonProps) => {
    return (
        <button
            className={`border border-primary bg-primary text-background rounded-full leading-tight px-6
                ${ size === "small" ? "py-2 pb-2.5" : "py-3 pb-3.5" } `}
        >
            { children }
        </button>
    )
}

export default Button