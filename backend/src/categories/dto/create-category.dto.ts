import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIn, IsNotEmpty, IsString } from 'class-validator';
import { trimString } from '../../common/transforms';
import { CATEGORY_GROUPS } from '../category.entity';
import type { CategoryGroup } from '../category.entity';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Праймер' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ enum: CATEGORY_GROUPS, example: 'face' })
  @IsIn(CATEGORY_GROUPS)
  group!: CategoryGroup;
}