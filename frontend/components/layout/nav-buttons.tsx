import Button from "@/components/ui/button"

const NavButtons = () => {
    return (
        <div className="flex items-center gap-3 ml-auto">
            <button className="text-text-muted p-2">
                Log in
            </button>

            <Button>
                Join
            </Button>
        </div>
    )
}

export default NavButtons