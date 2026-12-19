import { errorFormElementStyles, formElementStyles } from "@/components/form/styles"
import ErrorMessage from "@/components/form/error-message"

interface InputProps {
    label: string
    type?: "text" | "password" | "email" | "number"
    placeholder?: string
    name?: string
    value?: string
    defaultValue?: string
    error?: string
}

const Input = ({ label, type="text", placeholder, name, value, defaultValue, error }: InputProps) => {
    return (
        <label className="w-full">
            <p className="text-sm text-text-muted">
                { label }
            </p>

            <input
                type={ type }
                placeholder={ placeholder }
                name={ name }
                value={ value }
                defaultValue={ defaultValue }
                className={`${ formElementStyles } ${ error ? errorFormElementStyles : "" }`}
            />

            <ErrorMessage error={ error } />
        </label>
    )
}

export default Input