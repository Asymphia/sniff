"use client"

import { perfumes } from "@/lib/dummy_data"
import PerfumeCard from "@/components/perfumes/perfume-card"
import { useState } from "react"
import Link from "next/link"

const ScentFamily = () => {
    const scentFamilies = [
        { name: "Floral", number: 2, link: "", featuredPerfume: perfumes[0] },
        { name: "Woody", number: 5, link: "", featuredPerfume: perfumes[1] },
        { name: "Citrus", number: 7, link: "", featuredPerfume: perfumes[2] },
        { name: "Oriental", number: 1, link: "", featuredPerfume: perfumes[3] },
    ]

    const [active, setActive] = useState<typeof scentFamilies[0]>(scentFamilies[0])
    const [currentHover, setCurrentHover] = useState<null | typeof scentFamilies[0]>(null)

    const onHover = (item: typeof scentFamilies[0]) => {
        setActive(item)
        setCurrentHover(item)
    }

    return (
        <section>
            <h2 className="text-5xl mb-8">
                Start with a scent family
            </h2>

            <div className="grid grid-cols-[1.5fr_1fr] gap-12">
                <div>
                    {
                        scentFamilies.map((family, i) => (
                            <Link
                                href={ family.link }
                                key={ family.name }
                                className={`border-border pt-2 pb-5.5 flex justify-between items-end opacity-100! ${ i === scentFamilies.length - 1 ? "border-y" : "border-t" }` }
                                onMouseEnter={ () => onHover(family) }
                                onMouseLeave={ () => setCurrentHover(null) }
                            >
                                <h3 className={`text-9xl transition-opacity duration-300 ${ currentHover === null || currentHover.name === family.name ? "opacity-100" : "opacity-20" }`}>
                                    { family.name }
                                </h3>

                                <p className="text-text-muted">
                                    { family.number } perfumes
                                </p>
                            </Link>
                        ))
                    }
                </div>

                <PerfumeCard perfume={ active.featuredPerfume } />
            </div>
        </section>
    )
}

export default ScentFamily