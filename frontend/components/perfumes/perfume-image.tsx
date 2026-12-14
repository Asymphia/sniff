import Image, { StaticImageData } from "next/image"
import HeartButton from "@/components/perfumes/heart-button"

const PerfumeImage = ({ image, alt, isFavourite }: { image: StaticImageData, alt: string, isFavourite: boolean }) => {
    return (
        <div className="bg-tile group-hover:bg-[#222223] rounded-md aspect-5/6 flex items-end relative animate">
            <Image
                src={ image }
                alt={ alt }
                className="drop-shadow-[0_15px_20px_rgba(0,0,0,.6)] w-full animate group-hover:scale-102 group-hover:-translate-y-2"
            />

            <HeartButton isFavourite={ isFavourite } />
        </div>
    )
}

export default PerfumeImage