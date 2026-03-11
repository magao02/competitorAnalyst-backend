import { ProductEntity } from '@/products/domain/entities/product.entity';
import { ProductRepository } from '@/products/domain/repositories/product.repository';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';
import { SearchableInMemoryRepository } from '@/shared/domain/repositories/searchable-in-memory.repository';
import { SortDirection } from '@/shared/domain/repositories/searchable-repository-contract';
export class ProductInMemoryRepository
  extends SearchableInMemoryRepository<ProductEntity>
  implements ProductRepository.repository
{
  sortableFields: string[] = ['name', 'price', 'stock'];

  async findByName(name: string): Promise<ProductEntity> {
    const item = this.items.find(item => item.name === name);
    if (!item) {
      throw new NotFoundError(`Entity with name ${name} not found`);
    }
    return Promise.resolve(item);
  }

  protected async applyFilter(
    items: ProductEntity[],
    filter: ProductRepository.Filter,
  ): Promise<ProductEntity[]> {
    if (!filter) {
      return Promise.resolve(items);
    }
    return Promise.resolve(
      items.filter(item => {
        return item.props.name.toLowerCase().includes(filter.toLowerCase());
      }),
    );
  }

  protected async applySort(
    items: ProductEntity[],
    sort: string | null,
    sortDir: SortDirection | null,
  ): Promise<ProductEntity[]> {
    return !sort
      ? super.applySort(items, 'price', 'desc')
      : super.applySort(items, sort, sortDir);
  }
}
