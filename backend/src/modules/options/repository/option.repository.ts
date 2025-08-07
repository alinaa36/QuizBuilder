import { Prisma } from '@prisma/client';
import { PrismaService } from 'prisma/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class OptionsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(tx: Prisma.TransactionClient, data: Prisma.OptionCreateInput) {
    return tx.option.create({ data });
  }
}
