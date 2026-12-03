import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CartService {
  constructor(private prismaServise: PrismaService) {}
  getCart(userId: string) {
    return this.prismaServise.cartItem.findMany({
      where: { userId },
      include: {
        product: true,
      },
    });
  }
  async addItem(productId: string, userId: string) {
    const existingItem = await this.prismaServise.cartItem.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
    });
    if (existingItem) {
      return this.prismaServise.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + 1,
        },
      });
    }
    return this.prismaServise.cartItem.create({
      data: {
        userId,
        productId,
      },
    });
  }
  async removeItem(productId: string, userId: string) {
    const existingItem = await this.prismaServise.cartItem.findUnique({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
    });
    if (!existingItem) {
      throw new NotFoundException('Товар в корзине не найден');
    }
    if (existingItem.quantity > 1) {
      return this.prismaServise.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity - 1,
        },
      });
    }
    return this.prismaServise.cartItem.delete({
      where: {
        id: existingItem.id,
      },
    });
  }
  clearCart(userId: string) {
    return this.prismaServise.cartItem.deleteMany({
      where: { userId },
    });
  }
}
