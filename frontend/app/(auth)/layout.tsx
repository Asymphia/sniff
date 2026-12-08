import { ReactNode } from "react"

const AuthLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="container grid grid-cols-[1fr_1.2fr] gap-20 min-h-[91vh] my-16">
            <div className="flex flex-col justify-center">
                { children }
            </div>

            <div className="rounded-md overflow-hidden h-[91vh]">
                <video
                    src="/bottle-video.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    )
}

export default AuthLayout