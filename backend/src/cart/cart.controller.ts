import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/guards/auth.guard';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@Req() req: IRequestUser) {
    return this.cartService.getCart(req.user.userId);
  }
  @Post()
  addItem(@Req() req: IRequestUser, @Body('productId') productId: string) {
    return this.cartService.addItem(productId, req.user.userId);
  }
  @Delete('remove/:productId')
  deleteItem(@Req() req: IRequestUser, @Param('productId') productId: string) {
    return this.cartService.removeItem(productId, req.user.userId);
  }
  @Delete()
  clearCart(@Req() req: IRequestUser) {
    return this.cartService.clearCart(req.user.userId);
  }
}
interface IRequestUser {
  user: {
    userId: string;
  };
}
