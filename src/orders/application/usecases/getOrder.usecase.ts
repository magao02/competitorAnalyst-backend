import { OrderOutput, OrderOutputMapper } from '../dtos/orderOutput.dto';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';
import { UseCase as DefaultUseCase } from '@/shared/application/usecases/use-case';
import { OrderRepository } from '@/orders/domain/repositories/order.repository';

export namespace GetOrderUseCase {
  export type Input = {
    id: string;
  };

  export type Output = OrderOutput;

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(private readonly orderRepository: OrderRepository.repository) {}
    async execute(input: Input): Promise<Output> {
      const { id } = input;

      const order = await this.orderRepository.findById(id);
      if (!order) {
        throw new NotFoundError('Order not found');
      }
      return OrderOutputMapper.toOutput(order);
    }
  }
}
