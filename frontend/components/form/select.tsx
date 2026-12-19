import SwitchButton from "@/components/ui/switch-button"

interface SelectProps {
    items: string[] | number[]
}

const Select = ({ items }: SelectProps) => {
    return (
        <div className="flex items-center gap-2">
            {
                items.map(item => (
                    <SwitchButton element={ item } isActive={ false } key={ item } />
                 ))
            }
        </div>
    )
}

export default Select