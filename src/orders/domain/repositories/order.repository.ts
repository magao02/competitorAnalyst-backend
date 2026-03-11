import { OrderEntity } from '../entities/order.entity';
import {
  SearchableRepositoryInterface,
  SearchParams as DefaultSearchParams,
  SearchResult as DefaultSearchResult,
} from '@/shared/domain/repositories/searchable-repository-contract';

export const ORDER_REPOSITORY = Symbol('ORDER_REPOSITORY');

export namespace OrderRepository {
  export type Filter = string;

  export class SearchInput extends DefaultSearchParams {}
  export class SearchOutput extends DefaultSearchResult<OrderEntity, Filter> {}

  export type repository = SearchableRepositoryInterface<
    OrderEntity,
    Filter,
    SearchInput,
    SearchOutput
  >;
}
