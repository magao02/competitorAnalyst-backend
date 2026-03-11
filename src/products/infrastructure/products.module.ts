import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductInMemoryRepository } from './databases/in-memory/repositories/product-in-memory.repository';
import {
  PRODUCT_REPOSITORY,
  ProductRepository,
} from '../domain/repositories/product.repository';
import { CreateProductUseCase } from '../application/usecases/createProduct.usecase';
import { ListProductsUseCase } from '../application/usecases/listProducts.usecase';
import { GetProductUseCase } from '../application/usecases/getProduct.usecase';
import { UpdateProductUseCase } from '../application/usecases/updateProduct.usecase';
import { DeleteProductUseCase } from '../application/usecases/deleteProduct.usecase';
import { PrismaService } from '@/shared/infrastructure/database/prisma/prisma.service';
import { ProductPrismaRepository } from './databases/prisma/repositories/product-prisma.repository';
import { AuthModule } from '@/auth/infrastructure/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [ProductsController],
  providers: [
    {
      provide: PRODUCT_REPOSITORY,
      useFactory: (prisma: PrismaService) =>
        new ProductPrismaRepository(prisma),
      inject: [PrismaService],
    },
    {
      provide: PrismaService,
      useClass: PrismaService,
    },
    {
      provide: CreateProductUseCase.UseCase,
      useFactory: (repo: ProductRepository.repository) =>
        new CreateProductUseCase.UseCase(repo),
      inject: [PRODUCT_REPOSITORY],
    },
    {
      provide: ListProductsUseCase.UseCase,
      useFactory: (repo: ProductRepository.repository) =>
        new ListProductsUseCase.UseCase(repo),
      inject: [PRODUCT_REPOSITORY],
    },
    {
      provide: GetProductUseCase.UseCase,
      useFactory: (repo: ProductRepository.repository) =>
        new GetProductUseCase.UseCase(repo),
      inject: [PRODUCT_REPOSITORY],
    },
    {
      provide: UpdateProductUseCase.UseCase,
      useFactory: (repo: ProductRepository.repository) =>
        new UpdateProductUseCase.UseCase(repo),
      inject: [PRODUCT_REPOSITORY],
    },
    {
      provide: DeleteProductUseCase.UseCase,
      useFactory: (repo: ProductRepository.repository) =>
        new DeleteProductUseCase.UseCase(repo),
      inject: [PRODUCT_REPOSITORY],
    },
  ],
  exports: [PRODUCT_REPOSITORY],
})
export class ProductsModule {}
