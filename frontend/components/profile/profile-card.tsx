interface ProfileCardProps {
    title: string
    number: number
}

const ProfileCard = ({ title, number }: ProfileCardProps) => {
    return (
        <div className="border border-border rounded-md p-6">
            <p className="text-text-muted">
                { title }
            </p>

            <h2 className="text-5xl mt-1">
                { number }
            </h2>
        </div>
    )
}

export default ProfileCard