"use client"

import { HeartIcon } from "@heroicons/react/24/outline"
import { useState } from "react"
import type { MouseEvent } from "react"

const HeartButton = ({ isFavourite }: { isFavourite: boolean }) => {
    const [favourite, setFavourite] = useState<boolean>(isFavourite)

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        e.stopPropagation()

        setFavourite(prev => !prev)
    }

    return (
        <button
            className="animate opacity-100! p-2 rounded-full hover:bg-background hover:scale-110 absolute top-3 right-3"
            onClick={ e => handleClick(e) }
        >
            <HeartIcon className={`size-5 transition-all ${ favourite ? "fill-primary" : "fill-transparent" }`} />
        </button>
    )
}

export default HeartButton