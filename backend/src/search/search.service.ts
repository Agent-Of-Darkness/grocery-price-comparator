import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { Cache } from 'cache-manager';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { SearchLocationDto } from './dto/search.dto';

@Injectable()
export class SearchService {
  constructor(
    private prisma: PrismaService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async FindCheapestForMyCart(userId: string, dto: SearchLocationDto) {
    const userCart = await this.prisma.cartItem.findMany({
      where: {
        userId,
      },
    });

    if (userCart.length === 0) {
      throw new BadRequestException('Корзина пустая');
    }
    const productIds = userCart.map((item) => item.productId);

    return this.FindCheapestCartNearby(
      dto.lat,
      dto.lon,
      dto.radius,
      productIds,
    );
  }
  async FindCheapestCartNearby(
    userLat: number,
    userLon: number,
    radiusMeters: number,
    productIds: string[],
  ) {
    console.log(productIds);
    const sortedIds = [...productIds].sort().join(',');
    const cacheKey = `search:cart:${userLat}:${userLon}:${radiusMeters}:${sortedIds}`;
    const cachedResult = await this.cacheManager.get(cacheKey);
    if (cachedResult) {
      return cachedResult;
    }
    const nearbyStores = await this.prisma.$queryRaw<
      { id: string; name: string; address: string; distance: number }[]
    >`
      SELECT 
        id, 
        name, 
        address,
        lat,
        lon,
        ST_DistanceSphere(
          ST_MakePoint(lon, lat), 
          ST_MakePoint(${userLon}, ${userLat})
        ) AS distance
      FROM "Store"
      WHERE lat IS NOT NULL AND lon IS NOT NULL
        AND ST_DistanceSphere(
          ST_MakePoint(lon, lat), 
          ST_MakePoint(${userLon}, ${userLat})
        ) <= ${radiusMeters}
      ORDER BY distance ASC;
    `;

    if (nearbyStores.length === 0) {
      return {
        message: 'В данном радиусе магазины не найдены',
      };
    }

    const storeIds = nearbyStores.map((store) => store.id);
    const prices = await this.prisma.price.findMany({
      where: {
        storeId: {
          in: storeIds,
        },

        productId: {
          in: productIds,
        },
      },

      include: {
        product: true,
      },
    });

    const result = nearbyStores
      .map((store) => {
        const storePrices = prices.filter(
          (price) => price.storeId === store.id,
        );
        const cartTotal = storePrices.reduce(
          (sum, price) => sum + (price.discount || price.price),
          0,
        );

        return {
          storeName: store.name,
          address: store.address,
          distanceMeters: Math.round(store.distance),
          cartTotal,
          foundItemsCount: storePrices.length,
          totalItemsRequested: productIds.length,
          items: storePrices.map((price) => {
            return {
              tittle: price.product.title,
              price: price.discount || price.price,
            };
          }),
        };
      })
      .filter((r) => r.foundItemsCount > 0)
      .sort((a, b) => a.cartTotal - b.cartTotal);

    await this.cacheManager.set(cacheKey, result, 900000);
    return result;
  }
}
