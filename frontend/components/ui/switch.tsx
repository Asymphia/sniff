import SwitchButton from "@/components/ui/switch-button"

interface SwitchProps {
    elements: string[]
    active: string
}

const Switch = ({ elements, active }: SwitchProps) => {
    return (
        <div className="flex items-center gap-2">
            {
                elements.map((el, i) => (
                    <SwitchButton
                        element={ el }
                        isActive={ active === el }
                        key={ i }
                    />
                ))
            }
        </div>
    )
}

export default Switch