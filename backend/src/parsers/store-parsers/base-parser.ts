import { PriceService } from '../../price/price.service';
import { PrismaService } from '../../prisma/prisma.service';

export interface NormalizedProduct {
  title: string;
  price: number;
  discountPrice?: number;
  barcode: string;
}
export abstract class BaseStoreParser {
  abstract readonly storeName: string;
  constructor(
    protected readonly prisma: PrismaService,
    protected readonly price: PriceService,
  ) {}

  abstract fetchRawData(query: string): Promise<unknown>;
  abstract normalizeData(rawData: unknown): NormalizedProduct[];
  async processAndSave(query: string) {
    try {
      const rawData = await this.fetchRawData(query);
      const products = this.normalizeData(rawData);

      const store = await this.prisma.store.upsert({
        where: {
          name: this.storeName,
        },
        update: {},
        create: {
          name: this.storeName,
        },
      });

      const item = products[0];
      const product = await this.prisma.product.upsert({
        where: {
          barcode: item.barcode,
        },
        update: { title: item.title },
        create: {
          title: item.title,
          barcode: item.barcode,
        },
      });

      await this.price.addOrUpdatePrice({
        storeId: store.id,
        productId: product.id,
        price: item.price,
        discount: item.discountPrice,
      });
      return product;
    } catch (error) {
      console.error(error);
    }
  }
}
