import { Body, Controller, Post, Res, UseGuards } from '@nestjs/common';
import { SearchService } from './search.service';
import { SearchCartDto, SearchLocationDto } from './dto/search.dto';
import { JwtAuthGuard } from '../auth/guards/auth.guard';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Post('cart') // unauthorised users
  findCheapestCart(@Body() dto: SearchCartDto) {
    return this.searchService.FindCheapestCartNearby(
      dto.lat,
      dto.lon,
      dto.radius,
      dto.productIds,
    );
  }

  @Post('my-cart') // authorised users
  @UseGuards(JwtAuthGuard)
  findCheapesForMyCart(
    @Body() dto: SearchLocationDto,
    @Res()
    res: {
      user: {
        userId: string;
      };
    },
  ) {
    return this.searchService.FindCheapestForMyCart(res.user.userId, dto);
  }
}
