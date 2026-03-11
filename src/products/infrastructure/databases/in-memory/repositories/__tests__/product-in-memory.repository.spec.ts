import { ProductInMemoryRepository } from '../product-in-memory.repository';
import { ProductEntity } from '@/products/domain/entities/product.entity';

class TestProductInMemoryRepository extends ProductInMemoryRepository {
  public async applySortPublic(
    items: ProductEntity[],
    sort: string | null,
    sortDir: 'asc' | 'desc' | null,
  ): Promise<ProductEntity[]> {
    return super.applySort(items, sort, sortDir as any);
  }
}

describe('ProductInMemoryRepository.applySort', () => {
  it('uses default sort by price desc when sort is null', async () => {
    const repo = new TestProductInMemoryRepository();
    const items = [
      { props: { name: 'B', price: 10, stock: 5 } },
      { props: { name: 'A', price: 20, stock: 2 } },
      { props: { name: 'C', price: 5, stock: 8 } },
    ] as unknown as ProductEntity[];

    const sorted = await repo.applySortPublic(items, null, null);
    const names = sorted.map((i: ProductEntity) => i.props.name);
    expect(names).toEqual(['A', 'B', 'C']);
  });

  it('sorts by name ascending when sort=name and sortDir=asc', async () => {
    const repo = new TestProductInMemoryRepository();
    const items = [
      { props: { name: 'b', price: 10, stock: 5 } },
      { props: { name: 'A', price: 20, stock: 2 } },
      { props: { name: 'c', price: 5, stock: 8 } },
    ] as unknown as ProductEntity[];

    const sorted = await repo.applySortPublic(items, 'name', 'asc');
    const names = sorted.map((i: ProductEntity) => i.props.name);
    expect(names).toEqual(['A', 'b', 'c']);
  });

  it('sorts by stock descending when sort=stock and sortDir=desc', async () => {
    const repo = new TestProductInMemoryRepository();
    const items = [
      { props: { name: 'B', price: 10, stock: 5 } },
      { props: { name: 'A', price: 20, stock: 2 } },
      { props: { name: 'C', price: 5, stock: 8 } },
    ] as unknown as ProductEntity[];

    const sorted = await repo.applySortPublic(items, 'stock', 'desc');
    const names = sorted.map((i: ProductEntity) => i.props.name);
    expect(names).toEqual(['C', 'B', 'A']);
  });
});
