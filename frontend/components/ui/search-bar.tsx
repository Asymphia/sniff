import Button from "@/components/ui/button";

const SearchBar = ({ searchButton=false }: { searchButton?: boolean }) => {
    return (
        <div className="flex items-center gap-4 justify-between border-b border-b-border">
            <input
                type="text"
                placeholder="Search by name, brand or a scent..."
                className="flex-1 py-4 text-text-muted placeholder:text-text-muted"
            />

            <select className="shrink-0 py-4 text-text-muted">
                <option>Highest rated</option>
                <option>Most rated</option>
                <option>Newest releases</option>
                <option>Name A-Z</option>
            </select>

            {
                searchButton && (
                    <Button>
                        Search
                    </Button>
                )
            }
        </div>
    )
}

export default SearchBar