import { Module } from '@nestjs/common';
import { PrismaModule } from 'prisma/prisma.module';
import { QuestionRepository } from './repository/question.repository';
import { QuestionService } from './services/question.service';

@Module({
  imports: [PrismaModule],
  providers: [QuestionRepository, QuestionService],
  exports: [QuestionRepository],
})
export class QuestionModule {}
