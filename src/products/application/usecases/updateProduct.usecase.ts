import { ProductRepository } from '@/products/domain/repositories/product.repository';
import { ProductOutput, ProductOutputMapper } from '../dtos/ProductOutput';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';
import { UseCase as DefaultUseCase } from '@/shared/application/usecases/use-case';

export namespace UpdateProductUseCase {
  export type Input = {
    id: string;

    data: Partial<ProductOutput> & { id: string };
  };

  export type Output = ProductOutput;

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(
      private readonly productRepository: ProductRepository.repository,
    ) {}
    async execute(input: Input): Promise<Output> {
      const { data } = input;
      const { id } = data;

      const product = await this.productRepository.findById(id);
      if (!product) {
        throw new NotFoundError('Product not found');
      }

      product.update(data);

      const updated = await this.productRepository.update(product);

      return ProductOutputMapper.toOutput(product);
    }
  }
}
