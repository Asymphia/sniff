interface InputProps {
    label: string
    type?: "text" | "password" | "email"
    placeholder?: string
    name?: string
    value?: string
    defaultValue?: string
}

const Input = ({ label, type="text", placeholder, name, value, defaultValue }: InputProps) => {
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
                className="border-b border-border text-text-muted placeholder:text-text-muted py-2 w-full"
            />
        </label>
    )
}

export default Input