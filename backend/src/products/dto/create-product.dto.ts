import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
} from 'class-validator';
import { trimString, trimStringArray } from '../../common/transforms';

export class CreateProductDto {
  @ApiProperty({ example: 'Рассыпчатая пудра Essence fix & last 14h' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({ example: 'Essence' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  brand!: string;

  @ApiProperty({ example: 6, description: 'Идентификатор категории' })
  @IsInt()
  @Min(1)
  categoryId!: number;

  @ApiProperty({ example: '/src/assets/images/essence_fixandlast14h.jpg' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  image!: string;

  @ApiProperty({
    type: [String],
    example: ['жирная', 'нормальная'],
    description: 'Подходящие типы кожи или состояния',
  })
  @Transform(trimStringArray)
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  type!: string[];

  @ApiProperty({ example: 'zea mays (corn) starch, mica, tapioca starch' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  ingredients!: string;

  @ApiProperty({ example: 'Рассыпчатая пудра с эффектом фиксации до 14 часов.' })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  description!: string;
}