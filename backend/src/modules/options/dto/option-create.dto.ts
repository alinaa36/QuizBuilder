import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class OptionCreateDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  label: string;

  @IsString()
  @IsNotEmpty()
  @Matches(/\S/)
  value: string;
}
