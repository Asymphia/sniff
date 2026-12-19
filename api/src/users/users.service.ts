import { Injectable } from '@nestjs/common'
import { PrismaService } from "../prisma/prisma.service.js"
import { Prisma, User } from "../generated/prisma/client.js"

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) {}

    async findById(id: number): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { id }
        })
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: { email }
        })
    }

    async create(data: Prisma.UserCreateInput): Promise<User> {
        return this.prisma.user.create({
            data
        })
    }
}
