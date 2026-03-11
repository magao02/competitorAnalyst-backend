import { OrderEntity } from '@/orders/domain/entities/order.entity';

export type OrderOutput = {
  id: string;
  status: string;
  total: number;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
  }[];
};

export class OrderOutputMapper {
  static toOutput(entity: OrderEntity): OrderOutput {
    return entity.toJSON();
  }
}
