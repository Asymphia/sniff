import { StaticImageData } from "next/image"
import Image from "next/image"

interface PerfumeTableRowProps {
    name: string
    brand: string
    image: StaticImageData
}

const PerfumeTableRow = ({ name, brand, image }: PerfumeTableRowProps) => {
    return (
        <div className="flex items-center gap-3">
            <div className="bg-tile rounded-md aspect-5/6 flex items-center justify-center max-w-12">
                <Image
                    src={ image }
                    alt={` ${ name } perfume by ${ brand } `}
                    className="drop-shadow-[0_10px_15px_rgba(0,0,0,.5)]"
                />
            </div>

            <div>
                <h3 className="font-semibold">
                    { name }
                </h3>

                <p className="text-sm text-text-muted">
                    { brand }
                </p>
            </div>
        </div>
    )
}

export default PerfumeTableRow