import Stars from "@/components/perfumes/stars"

const PerfumeRating = ({ stars, ratings }: { stars: number, ratings: number }) => {
    return (
        <div className="flex items-center gap-4">
            <h2 className="text-6xl leading-none">
                { stars }
            </h2>

            <div className="relative top-1.5">
                <Stars number={ stars } />

                <span className="text-sm text-text-muted">
                    { ratings } ratings
                </span>
            </div>
        </div>
    )
}

export default PerfumeRating