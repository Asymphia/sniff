import { Controller, Get, HttpCode } from '@nestjs/common'
import { PerfumesService } from "./perfumes.service.js"
import { Public } from "@nestjs/authentication"
import { PerfumesDto } from "./perfumes.dto.js"

@Public()
@Controller('perfumes')
export class PerfumesController {
    constructor(private readonly perfumesService: PerfumesService) {}

    @Get()
    @HttpCode(204)
    async getAll(): Promise<PerfumesDto[]> {
        return await this.perfumesService.getAll()
    }
}
