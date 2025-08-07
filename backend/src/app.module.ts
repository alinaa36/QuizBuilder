import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from '../prisma/prisma.module';
import { QuizModule } from './modules/quiz/quiz.module';
import { OptionModule } from './modules/options/option.module';
import { QuestionModule } from './modules/question/question.module';

@Module({
  imports: [PrismaModule, QuizModule, OptionModule, QuestionModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
