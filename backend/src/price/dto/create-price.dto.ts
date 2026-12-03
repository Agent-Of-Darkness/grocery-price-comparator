import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreatePriceDto {
  @IsString()
  @IsNotEmpty()
  storeId!: string;
  @IsString()
  @IsNotEmpty()
  productId!: string;
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  price!: number;
  @IsNumber()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  discount?: number;
}
