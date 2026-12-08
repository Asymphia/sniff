import { Perfume } from "@/lib/dummy_data"
import Image from "next/image"
import { HeartIcon } from "@heroicons/react/24/outline"

const PerfumeCard = ({ perfume }: { perfume: Perfume }) => {
    return (
        <div>
            <div className="bg-tile rounded-md aspect-5/6 flex items-end relative">
                <Image
                    src={ perfume.image }
                    alt={`${ perfume.brand } - ${ perfume.name }`}
                    className="drop-shadow-[0_15px_20px_rgba(0,0,0,.6)]"
                />

                <div className="p-1 rounded-full bg-background absolute top-3 right-3">
                    <HeartIcon className="size-5" />
                </div>
            </div>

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