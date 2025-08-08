import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { QuizService } from '../services/quiz.service';
import { QuizCreateDto } from '../dto/quiz-create.dto';

@Controller('quizzes')
export class QuizController {
  constructor(private readonly quizService: QuizService) {}

  @Post()
  async createQuiz(@Body() quizCreateDto: QuizCreateDto) {
    return this.quizService.createQuiz(quizCreateDto);
  }

  @Get()
  async getAllQuizzes() {
    return this.quizService.getAll();
  }

  @Get(':id')
  async getQuizById(@Param('id') id: string) {
    return this.quizService.getOne(id);
  }

  @Delete(':id')
  async deleteQuiz(@Param('id') id: string) {
    return this.quizService.deleteOne(id);
  }
}
