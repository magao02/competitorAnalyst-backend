import { UpdateProductUseCase } from '@/products/application/usecases/updateProduct.usecase';
import { ProductInMemoryRepository } from '@/products/infrastructure/databases/in-memory/repositories/product-in-memory.repository';
import { ProductEntity } from '@/products/domain/entities/product.entity';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';

describe('UpdateProductUseCase', () => {
  let sut: UpdateProductUseCase.UseCase;
  let repo: ProductInMemoryRepository;

  beforeEach(() => {
    repo = new ProductInMemoryRepository();
    sut = new UpdateProductUseCase.UseCase(repo);
  });

  it('atualiza produto existente', async () => {
    const product = new ProductEntity({
      name: 'Produto A',
      description: 'Descrição A',
      category: 'Categoria X',
      price: 100,
      stock: 10,
    });
    await repo.insert(product);

    const updateSpy = jest.spyOn(repo, 'update');

    const input: UpdateProductUseCase.Input = {
      data: {
        id: product.id,
        name: 'Produto A Atualizado',
        price: 200,
      },
      id: product.id,
    };

    const output = await sut.execute(input);

    expect(updateSpy).toHaveBeenCalledTimes(1);
    expect(output.id).toBe(product.id);
    expect(output.name).toBe('Produto A Atualizado');
    expect(output.price).toBe(200);
  });

  it('lança NotFoundError quando produto não existe', async () => {
    const updateSpy = jest.spyOn(repo, 'update');

    const input: UpdateProductUseCase.Input = {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      data: {
        id: 'non-existing-id',
        name: 'Nome',
      } as any,
      id: 'non-existing-id',
    };

    await expect(sut.execute(input)).rejects.toBeInstanceOf(NotFoundError);
    expect(updateSpy).not.toHaveBeenCalled();
  });
});
