import { CreateProductUseCase } from '@/products/application/usecases/createProduct.usecase';
import { ProductInMemoryRepository } from '@/products/infrastructure/databases/in-memory/repositories/product-in-memory.repository';
import { BadRequestError } from '@/shared/application/errors/bad-request-error';

describe('CreateProductUseCase', () => {
  let sut: CreateProductUseCase.UseCase;
  let repo: ProductInMemoryRepository;

  beforeEach(() => {
    repo = new ProductInMemoryRepository();
    sut = new CreateProductUseCase.UseCase(repo);
  });

  it('cria um produto quando todos os campos são fornecidos', async () => {
    const input = {
      name: 'Produto A',
      description: 'Descrição A',
      category: 'Categoria X',
      price: 150,
      stock: 5,
    };

    const insertSpy = jest.spyOn(repo, 'insert');

    const output = await sut.execute(input);

    expect(insertSpy).toHaveBeenCalledTimes(1);
    expect(typeof output.id).toBe('string');
    expect(output).toMatchObject({
      name: input.name,
      description: input.description,
      category: input.category,
      price: input.price,
      stock: input.stock,
    });
  });

  it('lança BadRequestError quando algum campo obrigatório não é informado', async () => {
    const invalidInput = {
      name: '',
      description: 'Descrição',
      category: 'Categoria',
      price: 100,
      stock: 1,
    };

    const insertSpy = jest.spyOn(repo, 'insert');

    await expect(sut.execute(invalidInput as any)).rejects.toBeInstanceOf(
      BadRequestError,
    );
    expect(insertSpy).not.toHaveBeenCalled();
  });
});
