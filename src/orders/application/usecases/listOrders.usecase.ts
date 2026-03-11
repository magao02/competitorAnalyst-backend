import { UseCase as DefaultUseCase } from '@/shared/application/usecases/use-case';
import { SearchInput } from '@/shared/application/dtos/search-input';
import {
  PaginationOutput,
  PaginationOutputMapper,
} from '@/shared/application/dtos/pagination-output';
import { OrderOutput, OrderOutputMapper } from '../dtos/orderOutput.dto';
import { OrderRepository } from '@/orders/domain/repositories/order.repository';

export namespace ListOrdersUseCase {
  export type Input = SearchInput;

  export type Output = PaginationOutput<OrderOutput>;

  export class UseCase implements DefaultUseCase<Input, Output> {
    constructor(private readonly orderRepository: OrderRepository.repository) {}
    async execute(input: Input): Promise<Output> {
      const params = new OrderRepository.SearchInput(input);

      const result = await this.orderRepository.search(params);
      return this.toOutput(result);
    }

    private toOutput(searchResult: OrderRepository.SearchOutput): Output {
      const items = searchResult.items.map(item => {
        return OrderOutputMapper.toOutput(item);
      });
      return PaginationOutputMapper.toOutput(items, searchResult);
    }
  }
}
