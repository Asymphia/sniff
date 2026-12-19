interface SwitchButtonProps {
    element: string | number
    isActive: boolean
}

const  SwitchButton = ({ element, isActive }: SwitchButtonProps) => {
    return (
        <button
            className={`border rounded-full px-5 py-1.5 pb-2 leading-tight
                ${ isActive ? "border-primary bg-primary text-background" : "border-border bg-background text-primary" } `}
        >
            { element }
        </button>
    )
}

export default SwitchButton