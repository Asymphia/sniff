import { ReactNode } from "react"

interface SettingsGridProps {
    header: string
    text: string
    children: ReactNode
}

const SettingsGrid = ({ header, text, children }: SettingsGridProps) => {
    return (
        <div className="grid grid-cols-[1fr_2fr] gap-24 py-12 border-b border-border">
            <header>
                <h2 className="text-2xl">
                    { header }
                </h2>

                <p className="text-text-muted">
                    { text }
                </p>
            </header>

            { children }
        </div>
    )
}

export default SettingsGrid