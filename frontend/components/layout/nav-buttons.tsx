"use client"

import Button from "@/components/ui/button"
import Link from "next/link"
import { redirect } from "next/navigation"

const NavButtons = () => {
    return (
        <div className="flex items-center gap-3 ml-auto">
            <Link href="/login" className="text-text-muted p-2">
                Log in
            </Link>

            <Button size="small" onClick={ () => redirect("/register") }>
                Join
            </Button>
        </div>
    )
}

export default NavButtons