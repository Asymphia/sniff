import Image, { StaticImageData } from "next/image"

const PerfumeNote = ({ note, image }: { note: string, image: StaticImageData }) => {
    return (
        <div>
            <div className="aspect-square bg-tile rounded-md max-w-24 p-2">
                <Image src={ image } alt={ note } />
            </div>

            <p className="text-center text-sm mt-1">
                { note }
            </p>
        </div>
    )
}

export default PerfumeNote