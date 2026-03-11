import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Inject,
  Query,
  UseGuards,
} from '@nestjs/common';

import { CreateOrderDto } from './dtos/create-order.dto';
import { CreateOrderUseCase } from '../application/usecases/createOrder.usecase';
import { GetOrderUseCase } from '../application/usecases/getOrder.usecase';
import { ListOrdersUseCase } from '../application/usecases/listOrders.usecase';
import { ListOrdersDto } from './dtos/list-order.dto';
import { AuthGuard } from '@/auth/infrastructure/auth/auth.guard';

@Controller('orders')
export class OrdersController {
  @Inject(CreateOrderUseCase.UseCase)
  private createOrderUseCase: CreateOrderUseCase.UseCase;

  @Inject(ListOrdersUseCase.UseCase)
  private listOrdersUseCase: ListOrdersUseCase.UseCase;

  @Inject(GetOrderUseCase.UseCase)
  private getOrderUseCase: GetOrderUseCase.UseCase;

  @UseGuards(AuthGuard)
  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.createOrderUseCase.execute(createOrderDto);
  }

  @UseGuards(AuthGuard)
  @Get()
  findAll(@Query() searchParams: ListOrdersDto) {
    return this.listOrdersUseCase.execute(searchParams);
  }
  @UseGuards(AuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getOrderUseCase.execute({ id });
  }
}
