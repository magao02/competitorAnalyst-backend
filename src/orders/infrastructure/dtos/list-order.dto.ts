import { ListOrdersUseCase } from '@/orders/application/usecases/listOrders.usecase';
import { SortDirection } from '@/shared/domain/repositories/searchable-repository-contract';

export class ListOrdersDto implements ListOrdersUseCase.Input {
  page?: number;
  perPage?: number;
  sort?: string;
  sortDir?: SortDirection;
  filter?: string;
}
