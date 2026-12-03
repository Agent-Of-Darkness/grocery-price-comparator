import { Injectable } from '@nestjs/common';
import { PriceService } from '../../price/price.service';
import { PrismaService } from '../../prisma/prisma.service';
import { BaseStoreParser, NormalizedProduct } from './base-parser';
import { load } from 'cheerio';

interface Product {
  name: string;
  id: string;
  price: number;
  promotion: {
    discountPercent: number | null;
    isPromotion: boolean;
    oldPrice: number | null;
  };
}
@Injectable()
export class MagnitParserService extends BaseStoreParser {
  readonly storeName = 'Магнит';
  constructor(prisma: PrismaService, price: PriceService) {
    super(prisma, price);
  }
  async fetchRawData(query: string) {
    const url = `https://magnit.ru/search?term=${encodeURIComponent(query)}`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Ошибка http...');
      }

      const html = await response.text();
      const cheer = load(html);
      const firstProductLink = cheer(
        '.unit-catalog-product-preview a.pl-hover-base',
      )
        .first()
        .attr('href');
      if (!firstProductLink) return null;
      const idMatch = firstProductLink.match(/\/product\/(\d+)-/);
      const productId = idMatch ? idMatch[1] : null;
      if (!productId) return null;
      const apiUrl = `https://magnit.ru/webgate/v2/goods/${productId}/stores/992301?storetype=dostavka&catalogtype=3`;
      const apiResponse = await fetch(apiUrl);
      if (!apiResponse.ok) {
        throw new Error('Ошибка http...');
      }
      const productJson = (await apiResponse.json()) as Product;
      return productJson;
    } catch (error) {
      console.error(error);
    }
  }

  normalizeData(item: Product | null | undefined): NormalizedProduct[] {
    if (!item) return [];
    const currentPrice = item.promotion.oldPrice
      ? item.promotion.oldPrice / 100
      : item.price / 100;
    let promoPrice: number | undefined;
    if (item.promotion.isPromotion && item.promotion.oldPrice) {
      promoPrice = item.price / 100;
    }
    return [
      {
        title: item.name,
        barcode: item.id,
        price: currentPrice,
        discountPrice: promoPrice,
      },
    ];
  }
}
