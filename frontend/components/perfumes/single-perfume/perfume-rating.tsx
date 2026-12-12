import Stars from "@/components/perfumes/stars"

const PerfumeRating = ({ stars, ratings }: { stars: number, ratings: number }) => {
    return (
        <div className="flex items-center gap-3">
            <Stars number={ stars } />

            <span className="text-text-muted text-sm">
                { stars } from { ratings } ratings
            </span>
        </div>
    )
}

export default PerfumeRating