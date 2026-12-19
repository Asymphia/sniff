import { StarIcon } from "@heroicons/react/24/solid"

const StarsInput = () => {
    return (
        <div className="flex items-center gap-px">
            {
                [0, 1, 2, 3, 4].map((_, i) => (
                    <StarIcon className="size-6 text-text-muted opacity-60" key={ i } />
                ))
            }
        </div>
    )
}

export default StarsInput