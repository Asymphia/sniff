import { Module } from '@nestjs/common'
import { SessionAuth } from "./session-auth.provider.js"
import { UsersModule } from "../users/users.module.js"
import { AuthController } from './auth.controller.js'
import { CredentialsService } from "./credentials.service.js"

@Module({
    imports: [UsersModule],
    providers: [SessionAuth, CredentialsService],
    controllers: [AuthController]
})
export class AuthModule {}
