import Link from "next/link"
import PerfumeGrid from "@/components/perfumes/perfume-grid"
import { perfumes } from "@/lib/dummy_data"

const TopRated = () => {
    const topRated = [...perfumes].sort((a, b) => b.rating - a.rating).slice(0, 3)

    return (
        <section>
            <div className="flex items-end justify-between gap-6 mb-8">
                <h2 className="text-5xl">
                    Top rated perfumes
                </h2>

                <Link href="/perfumes" className="underline">
                    All perfumes
                </Link>
            </div>

            {/*<PerfumeGrid perfumes={ topRated } />*/}
        </section>
    )
}

export default TopRated