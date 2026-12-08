import { perfumes } from "@/lib/dummy_data"
import PerfumeCard from "@/components/perfumes/perfume-card"
import PageHeader from "@/components/ui/page-header"
import PerfumeFilters from "@/components/perfumes/perfume-filters"

const PerfumesPage = () => {
    return (
        <main className="container space-y-14">
            <PageHeader
                header="Perfumes"
                description="10 results in total"
            />

            <PerfumeFilters />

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