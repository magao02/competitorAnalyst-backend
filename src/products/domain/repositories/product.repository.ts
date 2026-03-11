import { ProductEntity } from '../entities/product.entity';
import {
  SearchableRepositoryInterface,
  SearchParams as DefaultSearchParams,
  SearchResult as DefaultSearchResult,
} from '@/shared/domain/repositories/searchable-repository-contract';

export const PRODUCT_REPOSITORY = Symbol('PRODUCT_REPOSITORY');

export namespace ProductRepository {
  export type Filter = string;

  export class SearchInput extends DefaultSearchParams {}
  export class SearchOutput extends DefaultSearchResult<
    ProductEntity,
    Filter
  > {}

  export interface repository extends SearchableRepositoryInterface<
    ProductEntity,
    Filter,
    SearchInput,
    SearchOutput
  > {
    findByName(name: string): Promise<ProductEntity>;
  }
}
