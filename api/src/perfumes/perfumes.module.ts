import { Module } from '@nestjs/common';
import { PerfumesService } from './perfumes.service.js';
import { PerfumesController } from './perfumes.controller.js';

@Module({
  providers: [PerfumesService],
  controllers: [PerfumesController]
})
export class PerfumesModule {}
