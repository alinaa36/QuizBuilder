import { Type } from 'class-transformer';
import {
  IsString,
  IsArray,
  ValidateNested,
  IsNotEmpty,
  Matches,
} from 'class-validator';
import { QuestionCreateDto } from 'src/modules/question/dtos/question-create.dto';

export class QuizCreateDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  title: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QuestionCreateDto)
  questions: QuestionCreateDto[];
}
