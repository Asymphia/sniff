type Item = {
    label: string
    value: number
}

interface PerfumeSeasonsPerformanceProps {
    header: string
    items: Item[]
    maxValue: number
}

const PerfumeSeasonsPerformance = ({ header, items, maxValue }: PerfumeSeasonsPerformanceProps) => {
    return (
        <div>
            <h2 className="text-3xl mb-5">
                { header }
            </h2>

            <div className="space-y-2">
                {
                    items.map(item => {
                        const width = item.value * 100 / maxValue

                        return (
                            <div
                                key={ item.label }
                                className="grid grid-cols-[1fr_6fr_.6fr] items-center"
                            >
                                <p>
                                    { item.label }
                                </p>

                                <div className="bg-tile rounded-md relative h-2">
                                    <div
                                        style={{ width: `${ width }%` }}
                                        className="bg-primary absolute top-0 bottom-0 left-0 rounded-md"
                                    />
                                </div>

                                <p className="text-right">
                                    { item.value }%
                                </p>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default PerfumeSeasonsPerformance