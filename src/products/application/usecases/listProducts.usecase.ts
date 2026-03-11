import { ProductRepository } from '@/products/domain/repositories/product.repository';
import { UseCase as DefaultUseCase } from '@/shared/application/usecases/use-case';
import { SearchInput } from '@/shared/application/dtos/search-input';
import {
  PaginationOutput,
  PaginationOutputMapper,
} from '@/shared/application/dtos/pagination-output';
import { ProductOutput, ProductOutputMapper } from '../dtos/ProductOutput';

export namespace ListProductsUseCase {
  export type Input = SearchInput;

  export type Output = PaginationOutput<ProductOutput>;

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(
      private readonly productRepository: ProductRepository.repository,
    ) {}
    async execute(input: Input): Promise<Output> {
      const params = new ProductRepository.SearchInput(input);

      const result = await this.productRepository.search(params);
      return this.toOutput(result);
    }

    private toOutput(searchResult: ProductRepository.SearchOutput): Output {
      const items = searchResult.items.map(item => {
        return ProductOutputMapper.toOutput(item);
      });
      return PaginationOutputMapper.toOutput(items, searchResult);
    }
  }
}
