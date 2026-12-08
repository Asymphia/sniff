import Link from "next/link"

const Nav = () => {
    const navItems = [
        { name: "Home", link: "/" },
        { name: "Perfumes", link: "/perfumes" },
    ]

    return (
        <nav className="flex items-center gap-4 mx-auto">
            {
                navItems.map(item => (
                    <Link href={ item.link } key={ item.link }>
                        { item.name }
                    </Link>
                ))
            }
        </nav>
    )
}

export default Nav