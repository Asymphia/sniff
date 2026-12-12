import SinglePerfumeReview from "@/components/perfumes/single-perfume/single-perfume-review"

const PerfumeReviews = () => {
    const dummyReviews = [
        {
            name: "John",
            surname: "Doe",
            email: "john@doe.com",
            stars: 5,
            date: "3 days ago",
            review: "Very pleasant, lasts all day."
        },
        {
            name: "Emily",
            surname: "Smith",
            email: "emily@smith.com",
            stars: 4,
            date: "1 week ago",
            review: "Beautiful fragrance with a lovely scent. Perfect for everyday use."
        },
        {
            name: "Michael",
            surname: "Brown",
            email: "michael@brown.com",
            stars: 5,
            date: "2 weeks ago",
            review: "One of my favourite perfumes. Great projection and impressive longevity."
        },
        {
            name: "Sophia",
            surname: "Wilson",
            email: "sophia@wilson.com",
            stars: 4,
            date: "1 month ago",
            review: "A really elegant and versatile scent. Not too strong, but gets noticed."
        }
    ]

    return (
        <div>
            <h2 className="text-5xl mb-6 mt-14">
                Reviews
            </h2>

            <div>
                {
                    dummyReviews.map((review, i) => (
                        <SinglePerfumeReview
                            name={ review.name }
                            surname={ review.surname }
                            email={ review.email }
                            stars={ review.stars }
                            date={ review.date }
                            review={ review.review }
                            key={ review.email }
                            className={ i === dummyReviews.length - 1 ? "border-y" : "" }
                        />
                    ))
                }
            </div>
        </div>
    )
}

export default PerfumeReviews