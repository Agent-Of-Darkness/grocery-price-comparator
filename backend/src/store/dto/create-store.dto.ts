import { IsOptional, IsString, MinLength } from 'class-validator';

export class CreateStoreDto {
  @IsString()
  @MinLength(3)
  name!: string;
  @IsString()
  @IsOptional()
  @MinLength(5)
  address?: string;
}
