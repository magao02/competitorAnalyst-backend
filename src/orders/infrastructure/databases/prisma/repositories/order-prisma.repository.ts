import { PrismaService } from '@/shared/infrastructure/database/prisma/prisma.service';
import { OrderModelMapper } from '../models/order-model.mapper';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';
import { FailedConnectionError } from '@/shared/infrastructure/database/errors/failed-connection-error';
import { OrderRepository } from '@/orders/domain/repositories/order.repository';
import { OrderEntity } from '@/orders/domain/entities/order.entity';

export class OrderPrismaRepository implements OrderRepository.repository {
  constructor(private readonly prisma: PrismaService) {}
  update(entity: OrderEntity): Promise<void> {
    throw new Error('Method not implemented.');
  }
  delete(id: string): Promise<void> {
    throw new Error('Method not implemented.');
  }

  sortableFields: string[] = ['name', 'price', 'stock'];

  async search(
    props: OrderRepository.SearchInput,
  ): Promise<OrderRepository.SearchOutput> {
    const sortable = props.sort
      ? this.sortableFields.includes(props.sort)
      : false;
    const orderByField = sortable ? props.sort : 'createdAt';
    const orderByDir = sortable ? props.sortDir : 'desc';

    const counter = this.prisma.order.count({
      ...(props.filter && {}),
    });

    const models = this.prisma.order.findMany({
      include: {
        items: true,
      },

      ...(props.filter && {
        orderBy: {
          [orderByField as string]: orderByDir,
        },
        skip:
          props.page && props.page > 0 ? (props.page - 1) * props.perPage : 1,
        take: props.perPage && props.perPage > 0 ? props.perPage : 15,
      }),
    });
    const items = new OrderRepository.SearchOutput({
      items: (await models).map(model => OrderModelMapper.toEntity(model)),
      total: await counter,
      currentPage: props.page,
      perPage: props.perPage,
      sort: orderByField,
      sortDir: orderByDir,
      filter: props.filter,
    });
    return items;
  }
  async insert(entity: OrderEntity): Promise<void> {
    try {
      const data = OrderModelMapper.toPrisma(entity);

      await this.prisma.order.create({
        data,
        include: {
          items: true,
        },
      });
    } catch (error) {
      throw new FailedConnectionError(
        'An error occurred while inserting the item',
      );
    }
  }
  async findById(id: string): Promise<OrderEntity | null> {
    try {
      const item = await this.prisma.order.findUnique({
        where: { id },
        include: {
          items: true,
        },
      });
      if (!item) return null;
      return OrderModelMapper.toEntity(item);
    } catch (error) {
      throw new FailedConnectionError(
        'An error occurred while retrieving the item',
      );
    }
  }
  async findAll(): Promise<OrderEntity[]> {
    try {
      const items = await this.prisma.order.findMany();
      const mappedItems: OrderEntity[] = items.map(item =>
        OrderModelMapper.toEntity(item),
      );
      return mappedItems;
    } catch (error) {
      throw new FailedConnectionError(
        'An error occurred while retrieving all items',
      );
    }
  }
}
