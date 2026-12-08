import { Perfume } from "@/lib/dummy_data"
import Image from "next/image"
import { HeartIcon } from "@heroicons/react/24/outline"

const PerfumeCard = ({ perfume }: { perfume: Perfume }) => {
    return (
        <div className="">
            <div className="bg-[#111] rounded-md min-h-100 flex items-end relative">
                <Image
                    src={ perfume.image }
                    alt={`${ perfume.brand } - ${ perfume.name }`}
                />

                <div className="p-1 rounded-full bg-background absolute top-3 right-3">
                    <HeartIcon className="size-5" />
                </div>
            </div>

            <div className="grid grid-cols-2 mt-3">
                <h2>
                    { perfume.name }
                </h2>

                <p className="font-semibold text-right">
                    { perfume.rating }
                </p>

                <p className="text-sm font-light">
                    { perfume.brand }
                </p>

                <p className="text-sm text-right font-light">
                    { perfume.scent }
                </p>
            </div>
        </div>
    )
}

export default PerfumeCard