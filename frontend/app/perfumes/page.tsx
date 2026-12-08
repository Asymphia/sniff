import { perfumes } from "@/lib/dummy_data"
import PerfumeCard from "@/components/perfumes/perfume-card"

const PerfumesPage = () => {
    return (
        <main className="container">
            <h1 className="text-9xl">
                Perfumes
            </h1>

            <section className="grid grid-cols-3 gap-4">
                {
                    perfumes.map((perfume, i) => (
                        <PerfumeCard perfume={ perfume } key={ i } />
                    ))
                }
            </section>
        </main>
    )
}

export default PerfumesPage