import { StarIcon as StarOutline } from "@heroicons/react/24/outline"
import { StarIcon as StarSolid } from "@heroicons/react/24/solid"

const Stars = ({ number }: { number: number }) => {
    const rating = Math.min(5, Math.max(0, Math.round(number)))
    const starClasses = "text-primary size-3"

    return (
        <div className="flex items-center gap-px">
            {
                Array.from({ length: 5 }, (_, i) => (
                    i < rating ? <StarSolid key={ i } className={ starClasses } /> : <StarOutline key={ i } className={ starClasses } />
                ))
            }
        </div>
    )
}

export default Stars