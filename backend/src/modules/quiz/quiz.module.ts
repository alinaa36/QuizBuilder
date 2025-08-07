import { Module } from '@nestjs/common';
import { QuizController } from './controllers/quiz.controller';
import { QuizService } from './services/quiz.service';
import { QuizRepository } from './repository/quiz.repository';
import { PrismaModule } from 'prisma/prisma.module';
import { QuestionModule } from '../question/question.module';
import { OptionModule } from '../options/option.module';

@Module({
  imports: [PrismaModule, QuestionModule, OptionModule],
  controllers: [QuizController],
  providers: [QuizService, QuizRepository],
  exports: [QuizService],
})
export class QuizModule {}
