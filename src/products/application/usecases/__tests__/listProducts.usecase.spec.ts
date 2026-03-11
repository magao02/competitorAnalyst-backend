import { ListProductsUseCase } from '@/products/application/usecases/listProducts.usecase';
import { ProductInMemoryRepository } from '@/products/infrastructure/databases/in-memory/repositories/product-in-memory.repository';
import { ProductEntity } from '@/products/domain/entities/product.entity';

describe('ListProductsUseCase', () => {
  let sut: ListProductsUseCase.UseCase;
  let repo: ProductInMemoryRepository;

  beforeEach(() => {
    repo = new ProductInMemoryRepository();
    sut = new ListProductsUseCase.UseCase(repo);
  });

  it('retorna produtos paginados', async () => {
    await repo.insert(
      new ProductEntity({
        name: 'Produto A',
        description: 'Desc A',
        category: 'Cat',
        price: 10,
        stock: 1,
      }),
    );
    await repo.insert(
      new ProductEntity({
        name: 'Produto B',
        description: 'Desc B',
        category: 'Cat',
        price: 20,
        stock: 2,
      }),
    );
    await repo.insert(
      new ProductEntity({
        name: 'Produto C',
        description: 'Desc C',
        category: 'Cat',
        price: 30,
        stock: 3,
      }),
    );

    const input: ListProductsUseCase.Input = { page: 1, perPage: 2 };
    const output = await sut.execute(input);

    expect(output.items).toHaveLength(2);
    expect(output.total).toBe(3);
    expect(output.items[0]).toHaveProperty('id');
    expect(output.items[0]).toHaveProperty('name');
  });

  it('retorna vazio quando não há produtos', async () => {
    const input: ListProductsUseCase.Input = { page: 1, perPage: 2 };
    const output = await sut.execute(input);

    expect(output.items).toHaveLength(0);
    expect(output.total).toBe(0);
  });

  it('filtra produtos pelo termo de busca', async () => {
    await repo.insert(
      new ProductEntity({
        name: 'Match Product',
        description: 'Desc A',
        category: 'Cat',
        price: 10,
        stock: 1,
      }),
    );
    await repo.insert(
      new ProductEntity({
        name: 'Other Product',
        description: 'Desc B',
        category: 'Cat',
        price: 20,
        stock: 2,
      }),
    );

    const input: ListProductsUseCase.Input = {
      page: 1,
      perPage: 10,
      filter: 'Match',
    };
    const output = await sut.execute(input);

    expect(output.items).toHaveLength(1);
    expect(output.total).toBe(1);
    expect(output.items[0].name).toBe('Match Product');
  });
});
