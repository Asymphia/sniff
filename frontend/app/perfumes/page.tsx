import { perfumes } from "@/lib/dummy_data"
import PageHeader from "@/components/ui/page-header"
import PerfumeFilters from "@/components/perfumes/perfume-filters"
import PerfumeGrid from "@/components/perfumes/perfume-grid"

const PerfumesPage = () => {
    return (
        <div className="container space-y-14 my-32">
            <PageHeader
                header="Perfumes"
                description="10 results in total"
            />

            <PerfumeFilters />

            <PerfumeGrid perfumes={ perfumes } />
        </div>
    )
}

export default PerfumesPage