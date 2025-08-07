import { Injectable } from '@nestjs/common/decorators/core/injectable.decorator';
import { Prisma } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class QuestionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createQuestion(
    tx: Prisma.TransactionClient,
    data: Prisma.QuestionCreateInput,
  ) {
    return tx.question.create({ data });
  }
}
