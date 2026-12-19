const PerfumeHeading = ({ name, brand }: { name: string, brand: string }) => {
    return (
        <header>
            <p className="leading-tight">
                { brand }
            </p>

            <h1 className="text-8xl -mt-1">
                { name }
            </h1>
        </header>
    )
}

export default PerfumeHeading