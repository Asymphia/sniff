import ProfileCard from "@/components/profile/profile-card"

const ProfileCardGrid = () => {
    const cards = [
        { title: "Favourites", number: 4 },
        { title: "Ratings", number: 12 },
        { title: "Comments", number: 4 },
        { title: "Average rating", number: 4.3 }
    ]

    return (
        <section className="grid grid-cols-4 gap-8">
            {
                cards.map(card => (
                    <ProfileCard title={ card.title } number={ card.number } key={ card.title } />
                ))
            }
        </section>
    )
}

export default ProfileCardGrid