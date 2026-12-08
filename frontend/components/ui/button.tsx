import { ReactNode } from "react"

interface ButtonProps {
    children: ReactNode
}

const Button = ({ children }: ButtonProps) => {
    return (
        <button className="border border-primary bg-primary text-background rounded-full px-5 py-1.5 pb-2 leading-tight">
            { children }
        </button>
    )
}

export default Button