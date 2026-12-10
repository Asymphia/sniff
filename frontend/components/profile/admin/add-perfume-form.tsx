import Input from "@/components/form/input"
import Button from "@/components/ui/button"
import Textarea from "@/components/form/textarea";

const AddPerfumeForm = () => {
    /* TODO: Brand and scent family as selects combines with input */
    /* TODO: Notes as a tag input */

    return (
        <form className="flex flex-col gap-7">
            <Input label="Perfume name" type="text" />

            <div className="grid grid-cols-2 gap-7">
                <Input label="Brand" type="text" />

                <Input label="Scent family" type="text" />
            </div>

            <div className="grid grid-cols-2 gap-7">
                <Input label="Gender" type="text" />

                <Input label="Release date" type="number" />
            </div>

            <div className="grid grid-cols-3 gap-7">
                <Input label="Top notes" type="text" />

                <Input label="Heart notes" type="text" />

                <Input label="Base notes" type="text" />
            </div>

            <Textarea label="Description" />

            <Button className="mt-1 w-fit">
                Add perfume
            </Button>
        </form>
    )
}

export default AddPerfumeForm