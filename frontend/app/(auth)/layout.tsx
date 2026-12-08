import { ReactNode } from "react"
import Image from "next/image"
import dummyImg from "@/assets/dummy_img.webp"

const AuthLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="container grid grid-cols-[1fr_1.5fr] gap-20 min-h-[91vh] my-16">
            <div className="flex flex-col justify-center">
                { children }
            </div>

            <div className="bg-tile rounded-md flex items-center justify-center">
                <Image
                    src={ dummyImg }
                    alt={`An image of a perfume`}
                    className="drop-shadow-[0_15px_20px_rgba(0,0,0,.6)]"
                />
            </div>
        </div>
    )
}

export default AuthLayout