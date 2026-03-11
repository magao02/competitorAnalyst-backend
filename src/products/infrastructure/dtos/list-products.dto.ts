import { ListProductsUseCase } from '@/products/application/usecases/listProducts.usecase';
import { SortDirection } from '@/shared/domain/repositories/searchable-repository-contract';

export class ListProductsDto implements ListProductsUseCase.Input {
  page?: number;
  perPage?: number;
  sort?: string;
  sortDir?: SortDirection;
  filter?: string;
}
