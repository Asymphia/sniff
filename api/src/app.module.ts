import { Module } from '@nestjs/common'
import { AppController } from './app.controller.js'
import { AppService } from './app.service.js'
import { PrismaModule } from './prisma/prisma.module.js'
import { UsersModule } from './users/users.module.js'
import { AuthModule } from './auth/auth.module.js'
import { AuthenticationModule } from "@nestjs/authentication"
import { PerfumesModule } from './perfumes/perfumes.module.js';

@Module({
  imports: [PrismaModule, AuthenticationModule.forRoot({
    session: {
      absoluteTtl: '14d',
      idleTtl: '3d'
    }
  }), UsersModule, AuthModule, PerfumesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
