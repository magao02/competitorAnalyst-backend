import { CreateOrderUseCase } from '@/orders/application/usecases/createOrder.usecase';
import { OrderItem } from '@/orders/domain/entities/order-item.entity';
import { OrderStatus } from '@/orders/domain/entities/order.entity';

export class CreateOrderDto implements CreateOrderUseCase.Input {
  items: OrderItem[];
  status: OrderStatus;
}
