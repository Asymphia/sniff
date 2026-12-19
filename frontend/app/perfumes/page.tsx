import PageHeader from "@/components/ui/page-header"
import PerfumeFilters from "@/components/perfumes/perfume-filters"
import PerfumeGrid from "@/components/perfumes/perfume-grid"
import { getAllPerfumes } from "@/lib/perfume/perfume-actions"

const PerfumesPage = async () => {
    const perfumes = await getAllPerfumes()

    return (
        <div className="container space-y-14 my-32">
            <PageHeader
                header="Perfumes"
                description="10 results in total"
            />

            <PerfumeFilters />

            {
                perfumes ? (
                    <PerfumeGrid perfumes={ perfumes } />
                ) : (
                    <p>
                        No perfumes found.
                    </p>
                )
            }
        </div>
    )
}

export default PerfumesPage