import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Inject,
  Query,
  Put,
  HttpCode,
  UseGuards,
} from '@nestjs/common';

import { CreateProductDto } from './dtos/create-product.dto';
import { UpdateProductDto } from './dtos/update-product.dto';
import { CreateProductUseCase } from '../application/usecases/createProduct.usecase';
import { GetProductUseCase } from '../application/usecases/getProduct.usecase';
import { ListProductsUseCase } from '../application/usecases/listProducts.usecase';
import { UpdateProductUseCase } from '../application/usecases/updateProduct.usecase';
import { DeleteProductUseCase } from '../application/usecases/deleteProduct.usecase';
import { ListProductsDto } from './dtos/list-products.dto';
import { AuthGuard } from '@/auth/infrastructure/auth/auth.guard';

@Controller('products')
export class ProductsController {
  @Inject(CreateProductUseCase.UseCase)
  private createProdctUseCase: CreateProductUseCase.UseCase;

  @Inject(ListProductsUseCase.UseCase)
  private listProductsUseCase: ListProductsUseCase.UseCase;

  @Inject(GetProductUseCase.UseCase)
  private getProductUseCase: GetProductUseCase.UseCase;

  @Inject(UpdateProductUseCase.UseCase)
  private updateProductUseCase: UpdateProductUseCase.UseCase;

  @Inject(DeleteProductUseCase.UseCase)
  private deleteProductUseCase: DeleteProductUseCase.UseCase;

  @UseGuards(AuthGuard)
  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.createProdctUseCase.execute(createProductDto);
  }

  @UseGuards(AuthGuard)
  @Get()
  findAll(@Query() searchParams: ListProductsDto) {
    return this.listProductsUseCase.execute(searchParams);
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getProductUseCase.execute({ id });
  }

  @UseGuards(AuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.updateProductUseCase.execute({
      id,
      data: { id, ...updateProductDto },
    });
  }

  @UseGuards(AuthGuard)
  @HttpCode(204)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteProductUseCase.execute({ id });
  }
}
