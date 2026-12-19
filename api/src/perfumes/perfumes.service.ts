import { Injectable } from '@nestjs/common'
import { PrismaService } from "../prisma/prisma.service.js"
import { PerfumesDto } from "./perfumes.dto.js"

@Injectable()
export class PerfumesService {
    constructor(private readonly prisma: PrismaService) {}

    async getAll(): Promise<PerfumesDto[]> {
        const all = await this.prisma.perfume.findMany({
            include: {
                brand: true
            }
        })

        return all.map(perfume => ({
            id: perfume.id,
            name: perfume.name,
            slug: perfume.slug,
            brand: {
                name: perfume.brand.name,
                slug: perfume.brand.slug
            },
            gender: perfume.gender,
            mainAccord: "placeholder",
            releaseYear: perfume.releaseYear,
            averageRating: perfume.averageRating,
            imageUrl: perfume.imageUrl
        }))
    }
}
