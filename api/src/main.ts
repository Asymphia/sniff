import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module.js'
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger"
import { ValidationPipe } from "@nestjs/common"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  app.enableShutdownHooks()

  app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true
      })
  )

  const config = new DocumentBuilder()
    .setTitle("Sniff API")
    .setDescription("The Sniff API description")
    .setVersion("1.0")
    .addTag("perfumes")
    .build()

  const documentFactory = () => SwaggerModule.createDocument(app, config)

  if (process.env.NODE_ENV !== "production") {
    SwaggerModule.setup("api", app, documentFactory)
  }

  await app.listen(process.env.PORT ?? 3000)
}

await bootstrap()
