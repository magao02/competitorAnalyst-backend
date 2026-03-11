import { OrderEntity } from '@/orders/domain/entities/order.entity';
import { OrderRepository } from '@/orders/domain/repositories/order.repository';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';
import { SearchableInMemoryRepository } from '@/shared/domain/repositories/searchable-in-memory.repository';
import { SortDirection } from '@/shared/domain/repositories/searchable-repository-contract';
export class OrderInMemoryRepository
  extends SearchableInMemoryRepository<OrderEntity>
  implements OrderRepository.repository
{
  sortableFields: string[] = ['status', 'price', 'stock'];

  protected async applyFilter(
    items: OrderEntity[],
    filter: OrderRepository.Filter,
  ): Promise<OrderEntity[]> {
    if (!filter) {
      return Promise.resolve(items);
    }
    return Promise.resolve(
      items.filter(item => {
        return item.props.status.toLowerCase().includes(filter.toLowerCase());
      }),
    );
  }

  protected async applySort(
    items: OrderEntity[],
    sort: string | null,
    sortDir: SortDirection | null,
  ): Promise<OrderEntity[]> {
    return !sort
      ? super.applySort(items, 'price', 'desc')
      : super.applySort(items, sort, sortDir);
  }
}
