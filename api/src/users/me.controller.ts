import { Controller, Get } from "@nestjs/common"
import { type User } from "../generated/prisma/client.js"
import { CurrentUser } from "@nestjs/authentication"

@Controller('me')
export class MeController {
    @Get()
    me(@CurrentUser() user: User) {
        return user
    }
}