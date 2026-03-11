import { OrderItem } from '@/orders/domain/entities/order-item.entity';
import { OrderEntity } from '@/orders/domain/entities/order.entity';
import { ProductEntity } from '@/products/domain/entities/product.entity';
import { ValidationError } from '@/shared/domain/errors/validation-error';
import { Order } from '@prisma/client';

export class OrderModelMapper {
  static toEntity(prismaOrder: any): OrderEntity {
    const items = prismaOrder.items.map(
      (i: any) =>
        new OrderItem(i.productId, i.name, i.price.toNumber(), i.quantity),
    );

    return new OrderEntity(
      {
        items,
        status: prismaOrder.status,
        total: prismaOrder.total
          ? prismaOrder.total.toNumber()
          : items.reduce(
              (sum: number, item: OrderItem) =>
                sum + item.price * item.quantity,
              0,
            ),
      },
      prismaOrder.id,
    );
  }

  static toPrisma(order: OrderEntity) {
    return {
      id: order.id,
      status: order.status,
      total: order.total,
      items: {
        create: order.items.map((item: OrderItem) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
          name: item.name,
        })),
      },
    };
  }
}
