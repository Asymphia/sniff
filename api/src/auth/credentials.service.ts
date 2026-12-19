import { ConflictException, Injectable } from "@nestjs/common"
import { UsersService } from "../users/users.service.js"
import { PasswordHasher } from "@nestjs/authentication"
import { User } from "../generated/prisma/client.js"

@Injectable()
export class CredentialsService {
    constructor(private readonly userService: UsersService, private readonly passwordHasher: PasswordHasher) {}

    async register(firstName: string, lastName: string, email: string, password: string): Promise<User> {
        if (await this.userService.findByEmail(email)) {
            throw new ConflictException("User with email already exists")
        }

        return this.userService.create({
            firstName,
            lastName,
            email,
            password: await this.passwordHasher.hash(password),
        })
    }

    async verify(email: string, password: string): Promise<User | null> {
        const found = await this.userService.findByEmail(email)
        const valid = await this.passwordHasher.verify(password, found?.password)

        if(!valid || !found?.password) {
            return null
        }

        return found
    }
}