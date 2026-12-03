import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePriceDto } from './dto/create-price.dto';

@Injectable()
export class PriceService {
  constructor(private prisma: PrismaService) {}
  addOrUpdatePrice(dto: CreatePriceDto) {
    return this.prisma.price.upsert({
      where: {
        storeId_productId: {
          storeId: dto.storeId,
          productId: dto.productId,
        },
      },
      update: {
        price: dto.price,
        discount: dto.discount,
      },
      create: {
        price: dto.price,
        discount: dto.discount,
        store: {
          connect: { id: dto.storeId },
        },
        product: {
          connect: { id: dto.productId },
        },
      },
    });
  }
  getPricesByStore(storeId: string) {
    return this.prisma.price.findMany({
      where: { storeId },
      include: {
        product: true,
      },
    });
  }
}
