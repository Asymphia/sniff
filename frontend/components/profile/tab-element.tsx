import Link from "next/link";

interface TabElementProps {
    link: string
    title: string
}

const TabElement = ({  }) => {
    return (
        <Link
            href={ tabElement.link }
            key={ tabElement.link }
            className="px-1 py-3 text-text-muted"
        >
            { tabElement.title }
        </Link>
    )
}

export default TabElement