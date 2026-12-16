const PerfumeTimeOfDay = ({ day, evening }: { day: number, evening: number }) => {
    return (
        <div>
            <h2 className="text-3xl mb-5">
                Time of the day
            </h2>

            <div className="flex items-center rounded-md overflow-hidden">
                <div
                    style={{ width: `${ day }%` }}
                    className="bg-primary text-background py-2 px-4"
                >
                    Day { day }%
                </div>

                <div
                    style={{ width: `${ evening }%` }}
                    className="bg-tile text-primary py-2 px-4"
                >
                    Evening { evening }%
                </div>
            </div>
        </div>
    )
}

export default PerfumeTimeOfDay