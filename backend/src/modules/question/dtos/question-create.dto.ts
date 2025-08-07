import { QuestionType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsString,
  IsEnum,
  IsArray,
  IsOptional,
  ValidateNested,
  IsNotEmpty,
  Matches,
} from 'class-validator';
import { OptionCreateDto } from 'src/modules/options/dto/option-create.dto';

export class QuestionCreateDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  text: string;

  @IsEnum(QuestionType)
  type: QuestionType;

  @IsArray()
  @IsString({ each: true })
  correct: string[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OptionCreateDto)
  options?: OptionCreateDto[];
}
