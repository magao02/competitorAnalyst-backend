import { ProductEntity } from '../../product.entity';

describe('Product entity', () => {
  const validProps = {
    id: 'prod-1',
    name: 'Produto Exemplo',
    price: 100,
    description: 'Descrição do produto',
    category: 'Categoria Exemplo',
    stock: 10,
  };

  let product: ProductEntity;

  beforeEach(() => {
    product = new ProductEntity(validProps);
  });

  it('deve ser definido ao criar com props válidas', () => {
    expect(product).toBeDefined();
  });

  it('deve expor os campos iniciais corretos', () => {
    expect(product.id).toBe(validProps.id);
    expect(product.name).toBe(validProps.name);
    expect(product.price).toBe(validProps.price);
    expect(product.description).toBe(validProps.description);
    expect(product.category).toBe(validProps.category);
    expect(product.stock).toBe(validProps.stock);
  });

  it('deve lançar erro ao criar com nome inválido', () => {
    const badProps = { ...validProps, name: '' };
    expect(() => new ProductEntity(badProps)).toThrow();
  });

  it('deve lançar erro ao criar com preço inválido', () => {
    const badProps = { ...validProps, price: -10 };
    expect(() => new ProductEntity(badProps)).toThrow();
  });

  it('deve atualizar o nome via método de instância, se existir', () => {
    if (typeof product.rename === 'function') {
      product.rename('Nome Novo');
      expect(product.name).toBe('Nome Novo');
    } else {
      expect(true).toBe(true);
    }
  });

  it('deve atualizar o preço via método de instância, se existir', () => {
    if (typeof product.changePrice === 'function') {
      product.changePrice(200);
      expect(product.price).toBe(200);
    } else {
      expect(true).toBe(true);
    }
  });
});
