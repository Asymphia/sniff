const PerfumeHeading = ({ name, brand }: { name: string, brand: string }) => {
    return (
        <header>
            <p className="text-text-muted text-sm">
                { brand }
            </p>

            <h1 className="text-8xl">
                { name }
            </h1>
        </header>
    )
}

export default PerfumeHeading