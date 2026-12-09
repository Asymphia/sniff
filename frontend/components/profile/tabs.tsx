import Link from "next/link";

const Tabs = () => {
    const tabElements = [
        { title: "Favourites", link: "/profile" },
        { title: "My ratings", link: "/profile/ratings" },
        { title: "Comments", link: "/profile/comments" },
        { title: "Settings", link: "/profile/settings" }
    ]

    return (
        <div className="border-b border-border py-1 flex items-center gap-3">
            {
                tabElements.map(tabElement => (
                    <Link
                        href={ tabElement.link }
                        key={ tabElement.link }
                        className="px-1 py-3 text-text-muted"
                    >
                        { tabElement.title }
                    </Link>
                ))
            }
        </div>
    )
}

export default Tabs