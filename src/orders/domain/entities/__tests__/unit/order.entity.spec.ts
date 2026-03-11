import { OrderItem } from '../../order-item.entity';
import { OrderEntity, OrderStatus } from '../../order.entity';

describe('Order entity', () => {
  const validProps = {
    id: 'order-1',
    items: [{ productId: 'p1', name: 'Produto 1', price: 50, quantity: 2 }],
    total: 100,
    status: OrderStatus.Pendente,
  };

  let order: OrderEntity;

  beforeEach(() => {
    order = new OrderEntity({
      ...validProps,
      items: validProps.items.map(
        i => new OrderItem(i.productId, i.name, i.price, i.quantity),
      ),
    });
  });

  it('deve ser definido ao criar com props válidas', () => {
    expect(order).toBeDefined();
  });

  it('deve expor os campos iniciais corretos', () => {
    expect(order.items).toEqual(validProps.items);
    expect(order.total).toBe(validProps.total);
    expect(order.status).toBe(validProps.status);
  });

  it('deve lançar erro quando items não for array', () => {
    const bad = { ...validProps, items: null as unknown as any };
    expect(() => new OrderEntity(bad)).toThrow();
  });

  it('deve lançar erro quando total for inválido', () => {
    const bad = { ...validProps, total: -10 };
    expect(() => new OrderEntity(bad as any)).toThrow();
  });

  it('deve lançar erro quando status for inválido', () => {
    const bad = { ...(validProps as any), status: 'invalid' };
    expect(() => new OrderEntity(bad)).toThrow();
  });

  it('adiciona item válido e recalcula total', () => {
    const orderItem = new OrderItem('p2', 'Produto 2', 25, 1);
    order.addItem(orderItem);
    expect(order.items).toHaveLength(2);
    expect(order.total).toBe(125);
  });

  it('não permite adicionar item com quantidade inválida', () => {
    expect(() =>
      order.addItem(new OrderItem('p2', 'Produto 2', 25, 0)),
    ).toThrow();
  });

  it('remove item e recalcula total', () => {
    order.addItem(new OrderItem('p2', 'Produto 2', 25, 1));
    order.removeItem('p1');
    expect(order.items.find(i => i.productId === 'p1')).toBeUndefined();
    expect(order.total).toBe(25);
  });

  it('atualiza quantidade de item existente e recalcula total', () => {
    order.updateItemQuantity('p1', 3);
    expect(order.items.find(i => i.productId === 'p1')!.quantity).toBe(3);
    expect(order.total).toBe(150);
  });

  it('lança erro ao atualizar quantidade para valor negativo', () => {
    expect(() => order.updateItemQuantity('p1', -1)).toThrow();
  });

  it('lança erro ao atualizar quantidade de item inexistente', () => {
    expect(() => order.updateItemQuantity('nope', 1)).toThrow();
  });

  it('altera status do pedido', () => {
    order.changeStatus(OrderStatus.Concluído);
    expect(order.status).toBe(OrderStatus.Concluído);
  });
});
