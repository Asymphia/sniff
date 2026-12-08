import Logo from "./logo"
import Nav from "@/components/layout/nav"
import NavButtons from "@/components/layout/nav-buttons"

const Menu = () => {
    return (
        <div className="bg-background p-2 fixed left-0 right-0 top-0 z-20">
            <div className="container grid grid-cols-3 items-center gap-6">
                <Logo />

                <Nav />

                <NavButtons />
            </div>
        </div>
    )
}

export default Menu