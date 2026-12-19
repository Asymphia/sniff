import { ReactNode } from "react"

interface SettingsGridProps {
    header: string
    text?: string
    children: ReactNode
    className?: string
}

const SettingsGrid = ({ header, text="", children, className="" }: SettingsGridProps) => {
    return (
        <div className={`grid grid-cols-[1fr_2.5fr] gap-24 py-12 border-b border-border ${ className }`}>
            <header>
                <h2 className="text-2xl">
                    { header }
                </h2>

                {
                    text && (
                        <p className="text-text-muted">
                            { text }
                        </p>
                    )
                }
            </header>

            { children }
        </div>
    )
}

export default SettingsGrid