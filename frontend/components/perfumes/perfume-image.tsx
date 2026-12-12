import Image, { StaticImageData } from "next/image"
import { HeartIcon } from "@heroicons/react/24/outline"

const PerfumeImage = ({ image, alt }: { image: StaticImageData, alt: string }) => {
    return (
        <div className="bg-tile rounded-md aspect-5/6 flex items-end relative">
            <Image
                src={ image }
                alt={ alt }
                className="drop-shadow-[0_15px_20px_rgba(0,0,0,.6)] w-full"
            />

            <div className="p-1 rounded-full bg-background absolute top-3 right-3">
                <HeartIcon className="size-5" />
            </div>
        </div>
    )
}

export default PerfumeImage