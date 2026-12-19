import { Body, Controller, HttpCode, Post, UnauthorizedException } from '@nestjs/common'
import { Public, SignInService } from "@nestjs/authentication"
import { CredentialsService } from "./credentials.service.js"
import { LoginDto, RegisterDto } from "./auth.dto.js"

@Public()
@Controller('auth')
export class AuthController {
    constructor(private readonly credentialsService: CredentialsService, private readonly signInService: SignInService) {}

    @Post('register')
    async register(@Body() body: RegisterDto) {
        const user = await this.credentialsService.register(body.firstName, body.lastName, body.email, body.password)
        await this.signInService.signIn(user.id.toString(), { method: 'password' })
        return user
    }

    @Post('login')
    @HttpCode(200)
    async login(@Body() body: LoginDto) {
        const user = await this.credentialsService.verify(body.email, body.password)

        if(!user) {
            throw new UnauthorizedException('Invalid email or password')
        }

        const { session } = await this.signInService.signIn(user.id.toString(), { method: 'password' })
        return { mfaRequired: session.mfa === 'pending' }
    }

    @Post('logout')
    @HttpCode(204)
    async logout() {
        if (!(await this.signInService.signOut())) {
            throw new UnauthorizedException()
        }
    }
}
