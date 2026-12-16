type PerfumeAccords = {
    accord: string
    percentage: number
    color: string
}

interface PerfumeAccordsProps {
    accords: PerfumeAccords[]
}

const PerfumeAccords = ({ accords }: PerfumeAccordsProps) => {
    const sortedAccords = [...accords].sort((a, b) => b.percentage - a.percentage)
    const maxPercentage = sortedAccords[0]?.percentage ?? 0

    return (
        <div className="space-y-1">
            <h2 className="text-3xl mb-5">
                Main accords
            </h2>

            {
                accords.map(accord => {
                    const width = maxPercentage > 0 ? (accord.percentage / maxPercentage) * 100 : 0

                    return (
                        <div
                            key={ accord.accord }
                            style={{ width: `${ width }%`, backgroundColor: accord.color }}
                            className="rounded-md py-2 px-4 flex items-center justify-between"
                        >
                            <span className="font-medium">
                                { accord.accord }
                            </span>

                            <span>
                                { accord.percentage }%
                            </span>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default PerfumeAccords