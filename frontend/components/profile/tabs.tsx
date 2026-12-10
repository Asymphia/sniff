import TabElement from "@/components/profile/tab-element"

const Tabs = () => {
    const tabElements = [
        { title: "Favourites", link: "/profile" },
        { title: "My ratings", link: "/profile/ratings" },
        { title: "Comments", link: "/profile/comments" },
        { title: "Settings", link: "/profile/settings" }
    ]

    return (
        <div className="border-b border-border py-2 flex items-center gap-5 mb-0">
            {
                tabElements.map(tabElement => (
                    <TabElement link={ tabElement.link } title={ tabElement.title } key={ tabElement.link } />
                ))
            }
        </div>
    )
}

export default Tabs