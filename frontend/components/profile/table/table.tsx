import { ReactNode } from "react"
import TableHead from "@/components/profile/table/table-head"

type TableValue = string | number | boolean | ReactNode

type TableColumn = {
    header: string
    sortable: boolean
}

interface TableProps<T extends Record<string, TableValue>> {
    headers: TableColumn[]
    rows: T[]
}

const Table = <T extends Record<string, TableValue>,>({ headers, rows }: TableProps<T>) => {
    return (
        <table className="w-full table-auto">
            <thead>
                <tr className="border-b border-border">
                    {
                        headers.map(header => (
                            <TableHead title={ header.header } sortable={ header.sortable } key={ header.header } />
                        ))
                    }
                </tr>
            </thead>

            <tbody>
                {
                    rows.map((row, i) => (
                        <tr key={ i } className={ i === rows.length - 1 ? "border-none" : "border-b border-border" }>
                            {
                                Object.values(row).map((value, j) => (
                                    <td key={ j } className="py-4">
                                        { value }
                                    </td>
                                ))
                            }
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}

export default Table