import { Entity } from '@/shared/domain/entities/entity';
import { OrderItem } from './order-item.entity';

export type OrderProps = {
  items: OrderItem[];
  total: number;
  status: OrderStatus;
};

export enum OrderStatus {
  Pendente = 'Pendente',
  Concluído = 'Concluído',
  Cancelado = 'Cancelado',
}

export class OrderEntity extends Entity<OrderProps> {
  constructor(props: OrderProps, id?: string) {
    super(props, id);
    this.validateProps(props);
  }

  get items(): OrderItem[] {
    return this.props.items;
  }

  get total(): number {
    return this.props.total;
  }

  get status(): OrderStatus {
    return this.props.status;
  }

  addItem(item: OrderItem): void {
    if (item.quantity <= 0) throw new Error('Quantidade inválida');
    this.props.items.push(item);
    this.recalculateTotal();
  }

  removeItem(productId: string): void {
    this.props.items = this.props.items.filter(i => i.productId !== productId);
    this.recalculateTotal();
  }

  updateItemQuantity(productId: string, quantity: number): void {
    if (quantity < 0) throw new Error('Quantidade inválida');
    const item = this.props.items.find(i => i.productId === productId);
    if (!item) throw new Error('Item não encontrado no pedido');
    item.updateQuantity(quantity);
    this.recalculateTotal();
  }

  changeStatus(status: OrderStatus): void {
    this.props.status = status;
  }

  private recalculateTotal(): void {
    this.props.total = this.props.items.reduce((sum, i) => sum + i.subtotal, 0);
  }

  private validateProps(props: OrderProps): void {
    if (!Array.isArray(props.items)) throw new Error('Itens inválidos');
    if (props.items.some(i => i.quantity <= 0))
      throw new Error('Quantidade de item inválida');
    if (typeof props.total !== 'number' || props.total < 0)
      throw new Error('Total inválido');
    if (!Object.values(OrderStatus).includes(props.status))
      throw new Error('Status inválido');
  }
}
