import Link from "next/link"

const Footer = () => {
    return (
        <footer className="container border-t border-border flex justify-between gap-6 text-sm text-text-muted py-6">
            <p>
                &copy; 2026
            </p>

            <Link href="/privacy-policy">
                Privacy Policy
            </Link>
        </footer>
    )
}

export default Footer