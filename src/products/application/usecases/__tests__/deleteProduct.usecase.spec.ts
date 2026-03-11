import { DeleteProductUseCase } from '@/products/application/usecases/deleteProduct.usecase';
import { ProductInMemoryRepository } from '@/products/infrastructure/databases/in-memory/repositories/product-in-memory.repository';
import { ProductEntity } from '@/products/domain/entities/product.entity';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';

describe('DeleteProductUseCase', () => {
  let sut: DeleteProductUseCase.UseCase;
  let repo: ProductInMemoryRepository;

  beforeEach(() => {
    repo = new ProductInMemoryRepository();
    sut = new DeleteProductUseCase.UseCase(repo);
  });

  it('deleta produto existente', async () => {
    const product = new ProductEntity({
      name: 'Produto A',
      description: 'Descrição A',
      category: 'Categoria X',
      price: 100,
      stock: 10,
    });
    await repo.insert(product);

    const deleteSpy = jest.spyOn(repo, 'delete');

    await sut.execute({ id: product.id });

    expect(deleteSpy).toHaveBeenCalledWith(product.id);
    await expect(repo.findById(product.id)).rejects.toBeInstanceOf(
      NotFoundError,
    );
  });

  it('lança NotFoundError quando produto não existe', async () => {
    const deleteSpy = jest.spyOn(repo, 'delete');

    await expect(sut.execute({ id: 'non-existing-id' })).rejects.toBeInstanceOf(
      NotFoundError,
    );
    expect(deleteSpy).not.toHaveBeenCalled();
  });
});
