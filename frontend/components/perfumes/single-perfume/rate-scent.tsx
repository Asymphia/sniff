import Button from "@/components/ui/button"

const RateScent = () => {
    return (
        <div>
            <h3>
                Want to rate this scent?
            </h3>

            <p className="text-sm text-text-muted mt-1 mb-3">
                Log in to rate, comment and save it to your favourites.
            </p>

            <Button>
                Log in
            </Button>
        </div>
    )
}

export default RateScent