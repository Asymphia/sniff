type PerfumeDetails = {
    label: string
    value: string | number
}

interface PerfumeDetailsGridProps {
    items: PerfumeDetails[]
}

const PerfumeDetailsGrid = ({ items }: PerfumeDetailsGridProps) => {
    return (
        <div className="border-y border-border py-4 space-y-2 mt-9">
            {
                items.map(item => (
                    <div key={ item.label } className="grid grid-cols-[1fr_6fr] gap-4">
                        <p className="text-sm text-text-muted">
                            { item.label }
                        </p>

                        <p>
                            { item.value }
                        </p>
                    </div>
                ))
            }
        </div>
    )
}

export default PerfumeDetailsGrid