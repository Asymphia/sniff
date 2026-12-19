import { Perfume } from "@/lib/perfume/perfume-types"
import PerfumeImage from "@/components/perfumes/perfume-image"
import Link from "next/link"

const PerfumeCard = ({ perfume }: { perfume: Perfume }) => {
    return (
        <Link className="group opacity-100!" href={`/perfumes/${ perfume.name.toLowerCase() }`}>
            <PerfumeImage
                image={ perfume.imageUrl }
                alt={`${ perfume.name } by ${ perfume.brand }`}
            />

            <div className="mt-3 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                    <h2 className="font-semibold group-hover:underline underline-offset-2">
                        { perfume.name }
                    </h2>

                    <p className="font-semibold shrink-0">
                        { perfume.averageRating }
                    </p>
                </div>

                <div>
                    <div className="flex items-center justify-between gap-2">
                        <p className="text-sm text-text-muted">
                            { perfume.brand.name }
                        </p>

                        <p className="text-sm text-right text-text-muted">
                            { perfume.mainAccord }
                        </p>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                        <p className="text-sm text-text-muted">
                            { perfume.gender[0].toUpperCase() + perfume.gender.slice(1) }
                        </p>

                        <p className="text-sm text-right text-text-muted">
                            { perfume.releaseYear }
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default PerfumeCard