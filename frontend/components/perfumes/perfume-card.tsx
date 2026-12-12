import { Perfume } from "@/lib/dummy_data"
import PerfumeImage from "@/components/perfumes/perfume-image"

const PerfumeCard = ({ perfume }: { perfume: Perfume }) => {
    return (
        <div>
            <PerfumeImage
                image={ perfume.image }
                alt={`${ perfume.name } by ${ perfume.brand }`}
            />

            <div className="mt-3 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                    <h2 className="font-semibold">
                        { perfume.name }
                    </h2>

                    <p className="font-semibold shrink-0">
                        { perfume.rating }
                    </p>
                </div>

                <div>
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-sm text-text-muted">
                            { perfume.brand }
                        </p>

                        <p className="text-sm text-right text-text-muted">
                            { perfume.scent }
                        </p>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                        <p className="text-sm text-text-muted">
                            { perfume.gender[0].toUpperCase() + perfume.gender.slice(1) }
                        </p>

                        <p className="text-sm text-right text-text-muted">
                            { perfume.year }
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PerfumeCard