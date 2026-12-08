interface PageHeaderProps {
    header: string
    description?: string
}

const PageHeader = ({ header, description }: PageHeaderProps) => {
    return (
        <header>
            <h1 className="text-9xl mb-3">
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