/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { OrderInMemoryRepository } from '../order-in-memory.repository';
import { OrderEntity } from '@/orders/domain/entities/order.entity';

class TestOrderInMemoryRepository extends OrderInMemoryRepository {
  public async applySortPublic(
    items: OrderEntity[],
    sort: string | null,
    sortDir: 'asc' | 'desc' | null,
  ): Promise<OrderEntity[]> {
    return super.applySort(items, sort, sortDir as any);
  }

  public async applyFilterPublic(
    items: OrderEntity[],
    filter: string | null,
  ): Promise<OrderEntity[]> {
    return super.applyFilter(items, filter as any);
  }
}

describe('OrderInMemoryRepository', () => {
  it('uses default sort by price desc when sort is null', async () => {
    const repo = new TestOrderInMemoryRepository();
    const items = [
      {
        props: {
          name: 'B',
          items: [],
          total: 10,
          status: 'S',
          price: 10,
          stock: 5,
        },
      },
      {
        props: {
          name: 'A',
          items: [],
          total: 20,
          status: 'S',
          price: 20,
          stock: 2,
        },
      },
      {
        props: {
          name: 'C',
          items: [],
          total: 5,
          status: 'S',
          price: 5,
          stock: 8,
        },
      },
    ] as unknown as OrderEntity[];

    const sorted = await repo.applySortPublic(items, null, null);
    const names = sorted.map(i => (i as any).props.name);
    expect(names).toEqual(['A', 'B', 'C']);
  });

  it('sorts by status ascending when sort=status and sortDir=asc', async () => {
    const repo = new TestOrderInMemoryRepository();
    const items = [
      {
        props: {
          name: 'b',
          items: [],
          total: 10,
          status: 'b',
          price: 10,
          stock: 5,
        },
      },
      {
        props: {
          name: 'A',
          items: [],
          total: 20,
          status: 'A',
          price: 20,
          stock: 2,
        },
      },
      {
        props: {
          name: 'c',
          items: [],
          total: 5,
          status: 'c',
          price: 5,
          stock: 8,
        },
      },
    ] as unknown as OrderEntity[];

    const sorted = await repo.applySortPublic(items, 'status', 'asc');
    const names = sorted.map(i => (i as any).props.name);
    expect(names).toEqual(['A', 'b', 'c']);
  });

  it('filters by status (case-insensitive substring)', async () => {
    const repo = new TestOrderInMemoryRepository();
    const items = [
      { props: { items: [], total: 10, status: 'Pendente' } },
      { props: { items: [], total: 20, status: 'Concluído' } },
      { props: { items: [], total: 5, status: 'pendente-extra' } },
    ] as unknown as OrderEntity[];

    const filtered = await repo.applyFilterPublic(items, 'pend');
    const statuses = filtered.map(i => (i as any).props.status);
    expect(statuses).toEqual(['Pendente', 'pendente-extra']);
  });
});
