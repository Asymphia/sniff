import { cache } from "react"
import { Perfume } from "@/lib/perfume/perfume-types"

export const getAllPerfumes = cache(async (): Promise<Perfume[] | null> => {
    try {
        const res = await fetch(`${ process.env.API_INTERNAL_URL }/perfumes/getAll`)

        if(!res.ok) {
            return null
        }

        return (await res.json()) as Perfume[]
    } catch {
        return null
    }
})