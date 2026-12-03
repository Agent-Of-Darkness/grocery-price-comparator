import { Module } from '@nestjs/common';
import { ParsersController } from './parsers.controller';
import { PriceService } from '../price/price.service';
import { MagnitParserService } from './store-parsers/magnit-parser.service';

@Module({
  controllers: [ParsersController],
  providers: [PriceService, MagnitParserService],
})
export class ParsersModule {}
