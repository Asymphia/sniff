import { formElementStyles } from "@/components/form/styles"

interface TextareaProps {
    label?: string
    placeholder?: string
    name?: string
    value?: string
    defaultValue?: string
}

const Textarea = ({ label, placeholder, name, value, defaultValue }: TextareaProps) => {
    return (
        <label className="w-full">
            {
                label && (
                    <p className="text-sm text-text-muted">
                        { label }
                    </p>
                )
            }

            <textarea
                placeholder={ placeholder }
                name={ name }
                value={ value }
                defaultValue={ defaultValue }
                className={ formElementStyles }
            />
        </label>
    )
}

export default Textarea