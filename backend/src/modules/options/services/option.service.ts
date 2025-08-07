import { Injectable } from '@nestjs/common/decorators/core/injectable.decorator';
import { OptionsRepository } from '../repository/option.repository';

@Injectable()
export class OptionService {
  constructor(private readonly optionsRepository: OptionsRepository) {}
}
