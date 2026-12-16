import { StaticImageData } from "next/image"
import PerfumeNote from "@/components/perfumes/single-perfume/perfume-note"

type PerfumeNote = {
    note: string
    image: StaticImageData
}

interface PerfumeNotesProps {
    topNotes: PerfumeNote[]
    heartNotes: PerfumeNote[]
    baseNotes: PerfumeNote[]
}

const PerfumeNotes = ({ topNotes, heartNotes, baseNotes }: PerfumeNotesProps) => {
    const noteGroups = [
        { title: "Top notes", notes: topNotes },
        { title: "Heart notes", notes: heartNotes },
        { title: "Base notes", notes: baseNotes }
    ]

    return (
        <div className="space-y-4">
            <h2 className="text-3xl mb-5">
                Notes
            </h2>

            {
                noteGroups.map(group => (
                    <div key={ group.title }>
                        <h4 className="text-sm font-normal text-text-muted">
                            { group.title }
                        </h4>

                        <div className="flex flex-wrap items-center gap-3 mt-2">
                            {
                                group.notes.map(note => (
                                    <PerfumeNote key={ note.note } note={ note.note } image={ note.image } />
                                ))
                            }
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default PerfumeNotes