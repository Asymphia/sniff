interface SwitchButtonProps {
    element: string
    isActive: boolean
}

const  SwitchButton = ({ element, isActive }: SwitchButtonProps) => {
    return (
        <button className="border border-[#111] rounded-full px-3 py-1">
            { element }
        </button>
    )
}

export default SwitchButton