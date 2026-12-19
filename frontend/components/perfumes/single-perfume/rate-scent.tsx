import Button from "@/components/ui/button"
import Link from "next/link"
import { getCurrentUser } from "@/lib/auth/session"
import PerfumeReviewForm from "@/components/perfumes/perfume-review-form"

const RateScent = async () => {
    const user = await getCurrentUser()

    return (
        <div>
            {
                user ? (
                    <>
                        <h2 className="text-5xl mb-6 mt-14">
                            Your review
                        </h2>

                        <PerfumeReviewForm />
                    </>
                ) : (
                    <>
                        <h2>
                            Want to rate this scent?
                        </h2>

                        <p className="text-sm text-text-muted mt-1 mb-3">
                            Log in to rate, comment and save it to your favourites.
                        </p>

                        <Link href="/login">
                            <Button size="small">
                                Log in
                            </Button>
                        </Link>
                    </>
                )
            }
        </div>
    )
}

export default RateScent