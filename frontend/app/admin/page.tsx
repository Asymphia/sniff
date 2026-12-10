import PageHeader from "@/components/ui/page-header"
import SettingsGrid from "@/components/profile/settings/settings-grid"
import AddPerfumeForm from "@/components/profile/admin/add-perfume-form"
import Management from "@/components/profile/admin/management"
import Table from "@/components/profile/table/table"
import PerfumeTableRow from "@/components/profile/table/perfume-table-row"
import { perfumes } from "@/lib/dummy_data"
import TableButtons from "@/components/profile/table/table-buttons"

const AdminPage = () => {
    const dummyBrands = [
        { name: "Maison Rose", quantity: 10 },
        { name: "Bois Noir", quantity: 10 },
        { name: "Soleil", quantity: 10 },
    ]

    const dummyFamilies  = [
        { name: "Floral", quantity: 10 },
        { name: "Woody", quantity: 10 },
        { name: "Oriental", quantity: 10 },
        { name: "Citrus", quantity: 10 },
    ]

    const tableHeaders = [
        { header: "Perfumes", sortable: true },
        { header: "Family", sortable: true },
        { header: "Gender", sortable: true },
        { header: "Rating", sortable: true },
        { header: "Added date", sortable: true },
        { header: "Action", sortable: false }
    ]

    const tableRows = [
        {
            perfume: <PerfumeTableRow name={ perfumes[0].name } brand={ perfumes[0].brand } image={ perfumes[0].image } />,
            family: perfumes[0].scent,
            gender: perfumes[0].gender,
            rating: "4.3 (128)",
            date: "2 days ago",
            action: <TableButtons />
        },
        {
            perfume: <PerfumeTableRow name={ perfumes[1].name } brand={ perfumes[1].brand } image={ perfumes[1].image } />,
            family: perfumes[1].scent,
            gender: perfumes[1].gender,
            rating: "4.3 (128)",
            date: "2 days ago",
            action: <TableButtons />
        },
        {
            perfume: <PerfumeTableRow name={ perfumes[2].name } brand={ perfumes[2].brand } image={ perfumes[2].image } />,
            family: perfumes[2].scent,
            gender: perfumes[2].gender,
            rating: "4.3 (128)",
            date: "2 days ago",
            action: <TableButtons />
        },
    ]

    return (
        <div className="my-32 container">
            <PageHeader
                header="Admin panel"
                description="Only the admin adds perfumes, brands and scent families. A missing brand or family is created automatically."
                className="mb-14"
            />

            <SettingsGrid header="Add perfume" text="Pick a brand and family from the list or type a new one." className="border-y">
                <AddPerfumeForm />
            </SettingsGrid>

            <SettingsGrid header="Brands" text="Brands can also be added separately.">
                <Management elements={ dummyBrands } label="New brand" buttonText="Add brand" />
            </SettingsGrid>

            <SettingsGrid header="Scent families" text="E.g. oriental, woody, citrus.">
                <Management elements={ dummyFamilies } label="New family" buttonText="Add family" />
            </SettingsGrid>

            <SettingsGrid header="All perfumes" text="Newest first." className="border-none">
                <Table headers={ tableHeaders } rows={ tableRows } />
            </SettingsGrid>
        </div>
    )
}

export default AdminPage