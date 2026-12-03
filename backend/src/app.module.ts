import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma/prisma.service';
import { StoreModule } from './store/store.module';
import { PriceModule } from './price/price.module';
import { ProductModule } from './product/product.module';
import { ParsersModule } from './parsers/parsers.module';
import { SearchModule } from './search/search.module';
import { AuthModule } from './auth/auth.module';
import { CacheModule } from '@nestjs/cache-manager';
import { CartModule } from './cart/cart.module';
import KeyvRedis from '@keyv/redis';

@Module({
  imports: [
    PrismaModule,
    ConfigModule.forRoot({ isGlobal: true }),
    StoreModule,
    PriceModule,
    ProductModule,
    ParsersModule,
    SearchModule,
    AuthModule,
    CacheModule.register({
      isGlobal: true,
      stores: [new KeyvRedis('redis://localhost:6379')],
    }),
    CartModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
