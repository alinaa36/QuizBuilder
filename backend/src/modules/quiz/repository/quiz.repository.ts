import { PrismaService } from 'prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { Injectable } from '@nestjs/common';

@Injectable()
export class QuizRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createQuiz(data: Prisma.QuizCreateInput) {
    return this.prisma.quiz.create({
      data,
    });
  }

  async findAll() {
    return this.prisma.quiz.findMany({
      include: {
        _count: {
          select: { questions: true },
        },
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.quiz.findUnique({
      where: { id },
      include: {
        questions: {
          include: {
            options: true,
          },
        },
      },
    });
  }

  async deleteOne(id: string) {
    return this.prisma.quiz.delete({
      where: { id },
    });
  }
}
