import { Module } from '@nestjs/common';
import { PrismaModule } from 'prisma/prisma.module';
import { OptionsRepository } from './repository/option.repository';
import { OptionService } from './services/option.service';

@Module({
  imports: [PrismaModule],
  providers: [OptionsRepository, OptionService],
  exports: [OptionsRepository],
})
export class OptionModule {}
