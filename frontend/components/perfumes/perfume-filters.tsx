import Switch from "@/components/ui/switch"

const PerfumeFilters = () => {
    const scents = ["All", "Floral", "Woody", "Citrus", "Oriental"]

    return (
        <div>
            <Switch
                elements={ scents }
                active={ scents[0] }
            />
        </div>
    )
}

export default PerfumeFilters