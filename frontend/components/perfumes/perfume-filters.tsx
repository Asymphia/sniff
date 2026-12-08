import Switch from "@/components/ui/switch"
import SearchBar from "@/components/ui/search-bar"

const PerfumeFilters = () => {
    const families = ["All", "Floral", "Woody", "Citrus", "Oriental"]
    const genders = ["All", "Men", "Woman", "Unisex"]

    return (
        <div className="space-y-4">
            <div className="space-y-3">
                <Switch
                    elements={ families }
                    active={ families[0] }
                />

                <Switch
                    elements={ genders }
                    active={ genders[0] }
                />
            </div>

            <SearchBar />
        </div>
    )
}

export default PerfumeFilters