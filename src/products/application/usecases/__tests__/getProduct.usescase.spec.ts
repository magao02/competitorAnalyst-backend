import { GetProductUseCase } from '@/products/application/usecases/getProduct.usecase';
import { ProductInMemoryRepository } from '@/products/infrastructure/databases/in-memory/repositories/product-in-memory.repository';
import { ProductEntity } from '@/products/domain/entities/product.entity';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';

describe('GetProductUseCase', () => {
  let sut: GetProductUseCase.UseCase;
  let repo: ProductInMemoryRepository;

  beforeEach(() => {
    repo = new ProductInMemoryRepository();
    sut = new GetProductUseCase.UseCase(repo);
  });

  it('encontra um produto existente pelo id', async () => {
    const product = new ProductEntity({
      name: 'Produto A',
      description: 'Descrição A',
      category: 'Categoria X',
      price: 100,
      stock: 10,
    });

    await repo.insert(product);

    const output = await sut.execute({ id: product.id });

    expect(output).toMatchObject(product.toJSON());
    expect(typeof output.id).toBe('string');
  });

  it('lança NotFoundError quando produto não é encontrado', async () => {
    const findSpy = jest.spyOn(repo, 'findById');

    await expect(sut.execute({ id: 'non-existing-id' })).rejects.toBeInstanceOf(
      NotFoundError,
    );
    expect(findSpy).toHaveBeenCalledTimes(1);
  });
});
