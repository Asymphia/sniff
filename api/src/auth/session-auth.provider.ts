import { Injectable } from "@nestjs/common"
import { AuthenticationRegistry, SessionCookieProvider, SessionRecord } from "@nestjs/authentication"
import { User } from "../generated/prisma/client.js"
import { UsersService } from "../users/users.service.js"

@Injectable()
export class SessionAuth extends SessionCookieProvider<User> {

    constructor(private readonly usersService: UsersService, registry: AuthenticationRegistry) {
        super()
        registry.registerProvider(this)
    }

    validate(session: SessionRecord) {
        return this.usersService.findById(Number(session.userId))
    }
}