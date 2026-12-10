interface PageHeaderProps {
    header: string
    description?: string
    className?: string
}

const PageHeader = ({ header, description, className="" }: PageHeaderProps) => {
    return (
        <header className={ className }>
            <h1 className="text-9xl mb-5">
                { header }
            </h1>

            {
                description && (
                    <p className="text-text-muted">
                        { description }
                    </p>
                )
            }
        </header>
    )
}

export default PageHeader