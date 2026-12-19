import { Perfume } from "@/lib/dummy_data"
import PerfumeRating from "@/components/perfumes/single-perfume/perfume-rating"
import PerfumeHeading from "@/components/perfumes/single-perfume/perfume-heading"
import PerfumeDetailsGrid from "@/components/perfumes/single-perfume/perfume-details-grid"
import RateScent from "@/components/perfumes/single-perfume/rate-scent"
import PerfumeReviews from "@/components/perfumes/single-perfume/perfume-reviews"
import PerfumeImage from "@/components/perfumes/perfume-image"
import PerfumeAccords from "@/components/perfumes/single-perfume/perfume-accords"
import PerfumeNotes from "@/components/perfumes/single-perfume/perfume-notes"
import PerfumeTimeOfDay from "@/components/perfumes/single-perfume/perfume-time-of-day"
import PerfumeSeasonsPerformance from "@/components/perfumes/single-perfume/perfume-seasons-performance"

import brownSugarImg from "@/assets/notes/brown-sugar.png"
import carmelImg from "@/assets/notes/caramel.png"
import macadamiaImg from "@/assets/notes/macadamia.png"
import seaSaltImg from "@/assets/notes/salt-sea.png"
import sugarImg from "@/assets/notes/sugar.png"
import vanillaImg from "@/assets/notes/vanilla.png"
import whiteChocolate from "@/assets/notes/white-chocolate.png"

const PerfumeDetails = ({ perfume }: { perfume: Perfume }) => {
    const perfumeDetails = [
        { label: "Gender", value: perfume.gender },
        { label: "Released", value: perfume.year },
    ]

    const perfumeAccordsItems = [
        { accord: "Woody", percentage: 50, color: "#B88755" },
        { accord: "Spicy", percentage: 17, color: "#C76B4A" },
        { accord: "Aromatic", percentage: 12, color: "#779B83" }
    ]

    const perfumeNotes = {
        topNotes: [
            { note: "Brown sugar", image: brownSugarImg },
            { note: "Carmel", image: carmelImg },
            { note: "Macadamia", image: macadamiaImg },
        ],
        heartNotes: [
            { note: "Sea salt", image: seaSaltImg },
            { note: "Sugar", image: sugarImg },
        ],
        baseNotes: [
            { note: "Vanilla", image: vanillaImg },
            { note: "White chocolate", image: whiteChocolate },
        ]
    }

    const daytime = {
        day: 80,
        evening: 20
    }

    const seasons = [
        { label: "Spring", value: 20 },
        { label: "Summer", value: 40 },
        { label: "Fall", value: 25 },
        { label: "Winter", value: 15 }
    ]

    const performance = [
        { label: "Longevity", value: 4.5 },
        { label: "Projection", value: 3.8 }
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

            <div className="space-y-8">
                <div className="space-y-5">
                    <PerfumeHeading name={ perfume.name } brand={ perfume.brand } />

                    <PerfumeRating ratings={ perfume.numOfRatings } stars={ perfume.rating } />

                    <p className="text-xl">
                        { perfume.description }
                    </p>
                </div>

                <PerfumeDetailsGrid items={ perfumeDetails } />

                <PerfumeAccords accords={ perfumeAccordsItems } />

                <hr className="border-border" />

                <PerfumeNotes baseNotes={ perfumeNotes.baseNotes } heartNotes={ perfumeNotes.heartNotes } topNotes={ perfumeNotes.topNotes } />

                <hr className="border-border" />

                <PerfumeTimeOfDay day={ daytime.day } evening={ daytime.evening } />

                <hr className="border-border" />

                <PerfumeSeasonsPerformance items={ seasons } header="Seasons" maxValue={ 100 } />

                <hr className="border-border" />

                <PerfumeSeasonsPerformance items={ performance } header="Performance" maxValue={ 5 } />

                <hr className="border-border" />

                <RateScent />

                <PerfumeReviews />
            </div>
        </section>
    )
}

export default PerfumeDetails