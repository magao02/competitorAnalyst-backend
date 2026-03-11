import { Module } from '@nestjs/common';

import { ProductsModule } from '@/products/infrastructure/products.module';
import {
  ORDER_REPOSITORY,
  OrderRepository,
} from '../domain/repositories/order.repository';
import { CreateOrderUseCase } from '../application/usecases/createOrder.usecase';
import {
  PRODUCT_REPOSITORY,
  ProductRepository,
} from '@/products/domain/repositories/product.repository';
import { ListOrdersUseCase } from '../application/usecases/listOrders.usecase';
import { GetOrderUseCase } from '../application/usecases/getOrder.usecase';
import { OrdersController } from './orders.controller';
import { PrismaService } from '@/shared/infrastructure/database/prisma/prisma.service';
import { OrderPrismaRepository } from './databases/prisma/repositories/order-prisma.repository';
import { AuthModule } from '@/auth/infrastructure/auth/auth.module';
@Module({
  imports: [ProductsModule, AuthModule],
  controllers: [OrdersController],
  providers: [
    {
      provide: ORDER_REPOSITORY,
      useFactory: (prisma: PrismaService) => new OrderPrismaRepository(prisma),
      inject: [PrismaService],
    },
    {
      provide: PrismaService,
      useClass: PrismaService,
    },
    {
      provide: CreateOrderUseCase.UseCase,
      useFactory: (
        repo: OrderRepository.repository,
        productRepo: ProductRepository.repository,
      ) => new CreateOrderUseCase.UseCase(repo, productRepo),
      inject: [ORDER_REPOSITORY, PRODUCT_REPOSITORY],
    },
    {
      provide: ListOrdersUseCase.UseCase,
      useFactory: (repo: OrderRepository.repository) =>
        new ListOrdersUseCase.UseCase(repo),
      inject: [ORDER_REPOSITORY],
    },
    {
      provide: GetOrderUseCase.UseCase,
      useFactory: (repo: OrderRepository.repository) =>
        new GetOrderUseCase.UseCase(repo),
      inject: [ORDER_REPOSITORY],
    },
  ],
})
export class OrdersModule {}
