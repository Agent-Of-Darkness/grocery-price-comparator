import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PriceService } from './price.service';
import { CreatePriceDto } from './dto/create-price.dto';

@Controller('price')
export class PriceController {
  constructor(private readonly priceService: PriceService) {}

  @Post()
  createOrUpdate(@Body() createOrUpdatePriceDto: CreatePriceDto) {
    return this.priceService.addOrUpdatePrice(createOrUpdatePriceDto);
  }
  @Get('store/:id')
  getStorePrices(@Param('id') id: string) {
    return this.priceService.getPricesByStore(id);
  }
}
