import { ReactNode } from "react"
import Button from "@/components/ui/button"
import { useFormStatus } from "react-dom"

interface SubmitButtonProps {
    children: ReactNode
    className?: string
    pendingText?: string
}

const SubmitButton = ({ children, className, pendingText = "Pending..." }: SubmitButtonProps) => {
    const { pending } = useFormStatus()

    return (
        <Button type="submit" disabled={ pending } className={ className }>
            {
                pending ? pendingText : children
            }
        </Button>
    )
}

export default SubmitButton