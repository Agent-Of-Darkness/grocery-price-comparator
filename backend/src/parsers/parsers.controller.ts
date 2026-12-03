import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { MagnitParserService } from './store-parsers/magnit-parser.service';
import { JwtAuthGuard } from '../auth/guards/auth.guard';

@Controller('parsers')
export class ParsersController {
  constructor(private magnitParser: MagnitParserService) {}
  @Get('run/:query')
  @UseGuards(JwtAuthGuard)
  runParser(@Param('query') query: string) {
    return this.magnitParser.processAndSave(query);
  }
}
