import { ProductEntity } from '@/products/domain/entities/product.entity';
import { ProductRepository } from '@/products/domain/repositories/product.repository';
import { BadRequestError } from '@/shared/application/errors/bad-request-error';
import { ProductOutput, ProductOutputMapper } from '../dtos/ProductOutput';
import { UseCase as DefaultUseCase } from '@/shared/application/usecases/use-case';

export namespace CreateProductUseCase {
  export type Input = {
    name: string;
    description: string;
    category: string;
    price: number;
    stock: number;
  };

  export type Output = ProductOutput;

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(
      private readonly productRepository: ProductRepository.repository,
    ) {}
    async execute(input: Input): Promise<Output> {
      const { name, description, price, stock, category } = input;

      if (!name || !description || !price || !stock || !category) {
        throw new BadRequestError('All fields are required');
      }

      const product = new ProductEntity(input);
      await this.productRepository.insert(product);

      return ProductOutputMapper.toOutput(product);
    }
  }
}
