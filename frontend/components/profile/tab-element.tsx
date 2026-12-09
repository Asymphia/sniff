"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface TabElementProps {
    link: string
    title: string
}

const TabElement = ({ link, title }: TabElementProps) => {
    const pathname = usePathname()

    return (
        <Link
            href={ link }
            className={`px-1 py-2 border-b ${ pathname === link ? "border-primary text-primary pointer-events-none" : "border-background text-text-muted" }`}
        >
            { title }
        </Link>
    )
}

export default TabElement