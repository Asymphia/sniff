import PerfumeGrid from "@/components/perfumes/perfume-grid"
import { perfumes } from "@/lib/dummy_data"

interface SimilarPerfumesProps {
    scentFamily: string
}

const SimilarPerfumes = ({ scentFamily }: SimilarPerfumesProps) => {
    const similarPerfumes = perfumes.filter(p => p.scent === scentFamily).slice(0, 3)

    return (
        <section className="my-30">
            <h2 className="text-5xl mb-8">
                More { scentFamily[0].toLowerCase() + scentFamily.slice(1) } scents
            </h2>

            <PerfumeGrid perfumes={ similarPerfumes } />
        </section>
    )
}

export default SimilarPerfumes