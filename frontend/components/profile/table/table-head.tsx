import { ChevronDownIcon } from "@heroicons/react/24/outline"

interface TableHeadProps {
    title: string
    sortable?: boolean
}

const TableHead = ({ title, sortable=false }: TableHeadProps) => {
    return (
        <th className="text-text-muted text-sm font-normal py-3">
            <div className="flex items-center justify-center gap-2">
                <span>
                    { title }
                </span>

                {
                    sortable && (
                        <ChevronDownIcon className="size-4" />
                    )
                }
            </div>
        </th>
    )
}

export default TableHead