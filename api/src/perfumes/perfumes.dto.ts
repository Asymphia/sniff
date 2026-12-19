export class PerfumesDto {
    id: number
    name: string
    slug: string
    brand: {
        name: string
        slug: string
    }
    gender: string
    mainAccord: string
    releaseYear: number
    averageRating: number
    imageUrl: string
}