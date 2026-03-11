import {
  OrderEntity,
  OrderStatus,
} from '@/orders/domain/entities/order.entity';
import { ProductRepository } from '@/products/domain/repositories/product.repository';
import { BadRequestError } from '@/shared/application/errors/bad-request-error';
import { OrderOutput, OrderOutputMapper } from '../dtos/orderOutput.dto';
import { UseCase as DefaultUseCase } from '@/shared/application/usecases/use-case';
import { OrderRepository } from '@/orders/domain/repositories/order.repository';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';
import { InsufficientStockError } from '../errors/Insufficient-stock-error';
import { OrderItem } from '@/orders/domain/entities/order-item.entity';

export namespace CreateOrderUseCase {
  export type Input = {
    items: OrderItem[];
    status: OrderStatus;
  };

  export type Output = OrderOutput;

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(
      private readonly orderRepository: OrderRepository.repository,
      private readonly productRepository: ProductRepository.repository,
    ) {}
    async execute(input: Input): Promise<Output> {
      const { items, status } = input;

      if (!items || !status) {
        throw new BadRequestError('All fields are required');
      }

      const orderitems: OrderItem[] = [];

      for (const item of items) {
        const product = await this.productRepository.findById(item.productId);

        if (!product) {
          throw new NotFoundError(
            `Product with ID ${item.productId} not found`,
          );
        }

        if (item.quantity > product.stock) {
          throw new InsufficientStockError(
            `Insufficient stock for product ${product.name}`,
          );
        }
        const orderItem = new OrderItem(
          item.productId,
          product.name,
          product.price,
          item.quantity,
        );
        orderitems.push(orderItem);

        if (status === OrderStatus.Concluído) {
          product.decreaseStock(item.quantity);
          await this.productRepository.update(product);
        }
      }

      const total = orderitems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );

      const order = new OrderEntity({ items: orderitems, total, status });
      await this.orderRepository.insert(order);

      return OrderOutputMapper.toOutput(order);
    }
  }
}
