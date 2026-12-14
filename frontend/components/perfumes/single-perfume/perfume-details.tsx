import { Perfume } from "@/lib/dummy_data"
import PerfumeRating from "@/components/perfumes/single-perfume/perfume-rating"
import PerfumeHeading from "@/components/perfumes/single-perfume/perfume-heading"
import PerfumeDetailsGrid from "@/components/perfumes/single-perfume/perfume-details-grid"
import RateScent from "@/components/perfumes/single-perfume/rate-scent"
import PerfumeReviews from "@/components/perfumes/single-perfume/perfume-reviews"
import PerfumeImage from "@/components/perfumes/perfume-image"

const PerfumeDetails = ({ perfume }: { perfume: Perfume }) => {
    const perfumeDetails = [
        { label: "Scent family", value: perfume.scent },
        { label: "Gender", value: perfume.gender },
        { label: "Released", value: perfume.year },
        { label: "Top notes", value: perfume.topNotes },
        { label: "Heart notes", value: perfume.heartNotes },
        { label: "Base notes", value: perfume.baseNotes }
    ]

    return (
        <section className="grid grid-cols-[1fr_1.2fr] items-start gap-22 relative">
            <div className="sticky top-16 left-0 right-0">
                <PerfumeImage
                    image={ perfume.image }
                    alt={`${ perfume.name } by ${ perfume.brand }`}
                    isFavourite={ perfume.isFavourite }
                />
            </div>

            <div className="space-y-6">
                <PerfumeHeading name={ perfume.name } brand={ perfume.brand } />

                <PerfumeRating ratings={ perfume.numOfRatings } stars={ perfume.rating } />

                <p className="text-xl">
                    { perfume.description }
                </p>

                <PerfumeDetailsGrid items={ perfumeDetails } />

                <RateScent />

                <PerfumeReviews />
            </div>
        </section>
    )
}

export default PerfumeDetails