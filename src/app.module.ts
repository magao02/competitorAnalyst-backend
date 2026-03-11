import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EnvConfigModule } from './shared/infrastructure/env-config/env-config.module';
import { ProductsModule } from './products/infrastructure/products.module';
import { OrdersModule } from './orders/infrastructure/order.module';
import { PrismaService } from './shared/infrastructure/database/prisma/prisma.service';
import { DatabaseModule } from './shared/infrastructure/database/database.module';
import { AuthModule } from './auth/infrastructure/auth/auth.module';
import { LoggingInterceptor } from './shared/infrastructure/interceptors/logging.interceptor';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  imports: [
    EnvConfigModule,
    ProductsModule,
    OrdersModule,
    DatabaseModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaService,
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
  ],
})
export class AppModule {}
