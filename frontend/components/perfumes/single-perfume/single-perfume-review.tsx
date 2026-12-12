import Stars from "@/components/perfumes/stars"

interface SinglePerfumeReviewProps {
    name: string
    surname: string
    email: string
    stars: number
    date: string
    review: string
    className?: string
}

const SinglePerfumeReview = ({ name, surname, email, stars, date, review, className="" }: SinglePerfumeReviewProps) => {
    return (
        <div className={`py-5 border-t border-border ${ className }`}>
            <header className="flex items-center gap-3 mb-px">
                <h3>
                    { name } { surname } {" "}

                    <span className="text-text-muted font-normal">
                        ({ email })
                    </span>
                </h3>

                <Stars number={ stars } />
            </header>

            <div className="text-text-muted text-sm mb-1">
                { date }
            </div>

            <p>
                { review }
            </p>
        </div>
    )
}

export default SinglePerfumeReview