import { QuestionRepository } from '../repository/question.repository';
import { Injectable } from '@nestjs/common/decorators/core/injectable.decorator';

@Injectable()
export class QuestionService {
  constructor(private readonly questionRepository: QuestionRepository) {}
}
