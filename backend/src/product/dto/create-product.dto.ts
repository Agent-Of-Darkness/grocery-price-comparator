import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  title!: string;
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  category?: string;
  @IsString()
  @IsNotEmpty()
  barcode!: string;
}
