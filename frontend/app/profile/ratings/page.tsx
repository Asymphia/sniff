import Table from "@/components/profile/table/table"
import PerfumeTableRow from "@/components/profile/table/perfume-table-row";
import {perfumes} from "@/lib/dummy_data";
import TableButtons from "@/components/profile/table/table-buttons";
import Stars from "@/components/perfumes/stars";

const RatingsPage = () => {
    const tableHeaders = [
        { header: "Perfumes", sortable: true },
        { header: "Family", sortable: true },
        { header: "Gender", sortable: true },
        { header: "Your rating", sortable: true },
        { header: "Date", sortable: true },
        { header: "Action", sortable: false }
    ]

    const tableRows = [
        {
            perfume: <PerfumeTableRow name={ perfumes[0].name } brand={ perfumes[0].brand } image={ perfumes[0].image } />,
            family: perfumes[0].scent,
            gender: perfumes[0].gender,
            rating: <Stars number={ 3 } />,
            date: "2 days ago",
            action: <TableButtons />
        },
        {
            perfume: <PerfumeTableRow name={ perfumes[1].name } brand={ perfumes[1].brand } image={ perfumes[1].image } />,
            family: perfumes[1].scent,
            gender: perfumes[1].gender,
            rating: <Stars number={ 4 } />,
            date: "2 days ago",
            action: <TableButtons />
        },
        {
            perfume: <PerfumeTableRow name={ perfumes[2].name } brand={ perfumes[2].brand } image={ perfumes[2].image } />,
            family: perfumes[2].scent,
            gender: perfumes[2].gender,
            rating: <Stars number={ 2 } />,
            date: "2 days ago",
            action: <TableButtons />
        },
        {
            perfume: <PerfumeTableRow name={ perfumes[3].name } brand={ perfumes[3].brand } image={ perfumes[3].image } />,
            family: perfumes[3].scent,
            gender: perfumes[3].gender,
            rating: <Stars number={ 5 } />,
            date: "2 days ago",
            action: <TableButtons />
        },
        {
            perfume: <PerfumeTableRow name={ perfumes[4].name } brand={ perfumes[4].brand } image={ perfumes[4].image } />,
            family: perfumes[4].scent,
            gender: perfumes[4].gender,
            rating: <Stars number={ 1 } />,
            date: "2 days ago",
            action: <TableButtons />
        },
    ]

    return (
        <Table headers={ tableHeaders } rows={ tableRows } />
    )
}

export default RatingsPage