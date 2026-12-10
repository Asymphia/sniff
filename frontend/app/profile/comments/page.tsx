import Table from "@/components/profile/table/table"
import PerfumeTableRow from "@/components/profile/table/perfume-table-row"
import { perfumes } from "@/lib/dummy_data"
import TableButtons from "@/components/profile/table/table-buttons"

const CommentsPage = () => {
    const tableHeaders = [
        { header: "Perfumes", sortable: true },
        { header: "Comment", sortable: false },
        { header: "Date", sortable: true },
        { header: "Action", sortable: false }
    ]

    const tableRows = [
        {
            perfume: <PerfumeTableRow name={ perfumes[0].name } brand={ perfumes[0].brand } image={ perfumes[0].image } />,
            rating: <p>&ldquo;Elegant, not too sweet. Lasts about 6 hours.&ldquo;</p>,
            date: "2 days ago",
            action: <TableButtons />
        },
        {
            perfume: <PerfumeTableRow name={ perfumes[1].name } brand={ perfumes[1].brand } image={ perfumes[1].image } />,
            rating: <p>&ldquo;Elegant, not too sweet. Lasts about 6 hours.&ldquo;</p>,
            date: "2 days ago",
            action: <TableButtons />
        },
        {
            perfume: <PerfumeTableRow name={ perfumes[1].name } brand={ perfumes[1].brand } image={ perfumes[1].image } />,
            rating: <p>&ldquo;Elegant, not too sweet. Lasts about 6 hours.&ldquo;</p>,
            date: "2 days ago",
            action: <TableButtons />
        }
    ]

    return (
        <Table headers={ tableHeaders } rows={ tableRows } />
    )
}

export default CommentsPage