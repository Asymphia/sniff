import Link from "next/link"
import { ChevronLeftIcon } from "@heroicons/react/24/outline"
import { perfumes } from "@/lib/dummy_data"
import { notFound } from "next/navigation"
import PerfumeDetails from "@/components/perfumes/single-perfume/perfume-details"
import SimilarPerfumes from "@/components/perfumes/single-perfume/similar-perfumes"

const SinglePerfumePage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params
    /* TODO: slug instad of name */
    const perfume = perfumes.find(p => p.name.toLowerCase() === slug.toLowerCase())

    if(!perfume) {
        notFound()
    }

    return (
        <div className="container space-y-8 mt-19 mb-32">
            <Link href="/perfumes" className="flex items-center gap-2 text-text-muted">
                <ChevronLeftIcon className="size-4" />
                Back to perfumes
            </Link>

            <PerfumeDetails perfume={ perfume } />

            <SimilarPerfumes scentFamily={ perfume.scent } />
        </div>
    )
}

export default SinglePerfumePage