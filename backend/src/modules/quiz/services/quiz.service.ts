import { Injectable } from '@nestjs/common';
import { Quiz } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { QuestionRepository } from 'src/modules/question/repository/question.repository';
import { QuizCreateDto } from '../dto/quiz-create.dto';
import { OptionsRepository } from 'src/modules/options/repository/option.repository';
import { QuizRepository } from '../repository/quiz.repository';

@Injectable()
export class QuizService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly questionRepository: QuestionRepository,
    private readonly optionRepo: OptionsRepository,
    private readonly quizRepository: QuizRepository,
  ) {}

  async createQuiz(dto: QuizCreateDto): Promise<Quiz> {
    return await this.prisma.$transaction(async (tx) => {
      const quiz = await tx.quiz.create({
        data: { title: dto.title },
      });

      const createdQuestions: Awaited<
        ReturnType<typeof this.questionRepository.createQuestion>
      >[] = [];

      for (const questionDto of dto.questions) {
        const question = await this.questionRepository.createQuestion(tx, {
          text: questionDto.text,
          type: questionDto.type,
          correct: questionDto.correct,
          quiz: { connect: { id: quiz.id } },
        });
        createdQuestions.push(question);
      }

      for (let i = 0; i < createdQuestions.length; i++) {
        const question = createdQuestions[i];
        const questionDto = dto.questions[i];

        if (questionDto.options?.length) {
          for (const opt of questionDto.options) {
            await this.optionRepo.create(tx, {
              label: opt.label,
              value: opt.value,
              question: { connect: { id: question.id } },
            });
          }
        }
      }

      return quiz;
    });
  }

  async getAll() {
    return this.quizRepository.findAll();
  }

  async getOne(id: string) {
    return this.quizRepository.findOne(id);
  }

  async deleteOne(id: string) {
    return this.quizRepository.deleteOne(id);
  }
}
