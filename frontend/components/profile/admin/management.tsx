import Input from "@/components/form/input"
import Button from "@/components/ui/button"

type Element = {
    name: string
    quantity: number
}

interface ManagementProps {
    elements: Element[]
    label: string
    buttonText: string
}

const Management = ({ elements, label, buttonText }: ManagementProps) => {
    const dummyBrands = [
        { name: "Maison Rose", quantity: 10 },
        { name: "Bois Noir", quantity: 10 },
        { name: "Soleil", quantity: 10 },
    ]

    return (
        <div>
            <div>
                {
                    elements.map(element => (
                        <div key={ element.name } className="flex items-center justify-between gap-3 py-4 border-t border-border">
                            <p>
                                { element.name }
                            </p>

                            <p className="text-sm text-text-muted">
                                { element.quantity } perfumes
                            </p>
                        </div>
                    ))
                }
            </div>

            <div className="flex items-center gap-4 mt-9">
                <Input label={ label } />

                <Button className="shrink-0" style="secondary">
                    { buttonText }
                </Button>
            </div>
        </div>
    )
}

export default Management