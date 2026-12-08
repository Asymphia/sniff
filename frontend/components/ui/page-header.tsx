interface PageHeaderProps {
    header: string
    description?: string
}

const PageHeader = ({ header, description }: PageHeaderProps) => {
    return (
        <header>
            <h1 className="text-9xl mb-2">
                { header }
            </h1>

            {
                description && (
                    <p>
                        { description }
                    </p>
                )
            }
        </header>
    )
}

export default PageHeader