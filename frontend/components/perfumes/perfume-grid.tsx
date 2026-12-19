import { Perfume } from "@/lib/perfume/perfume-types"
import PerfumeCard from "@/components/perfumes/perfume-card"

const PerfumeGrid = ({ perfumes }: { perfumes: Perfume[] }) => {
    return (
        <section className="grid grid-cols-3 gap-6">
            {
                perfumes.map((perfume, i) => (
                    <PerfumeCard perfume={ perfume } key={ i } />
                ))
            }
        </section>
    )
}

export default PerfumeGrid