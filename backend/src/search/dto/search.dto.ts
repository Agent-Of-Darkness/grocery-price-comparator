import { IsArray, IsNumber, IsString } from 'class-validator';

export class SearchLocationDto {
  @IsNumber()
  lat!: number;
  @IsNumber()
  lon!: number;
  @IsNumber()
  radius!: number;
}

export class SearchCartDto extends SearchLocationDto {
  @IsArray()
  @IsString({ each: true })
  productIds!: string[];
}
