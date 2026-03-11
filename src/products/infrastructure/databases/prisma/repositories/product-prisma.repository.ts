import { ProductEntity } from '@/products/domain/entities/product.entity';
import { ProductRepository } from '@/products/domain/repositories/product.repository';
import { PrismaService } from '@/shared/infrastructure/database/prisma/prisma.service';
import { ProductModelMapper } from '../models/product-model.mapper';
import { NotFoundError } from '@/shared/domain/errors/not-found-error';
import { FailedConnectionError } from '@/shared/infrastructure/database/errors/failed-connection-error';

export class ProductPrismaRepository implements ProductRepository.repository {
  constructor(private readonly prisma: PrismaService) {}

  sortableFields: string[] = ['name', 'price', 'stock'];

  async findByName(name: string): Promise<ProductEntity> {
    try {
      const item = await this.prisma.product.findFirstOrThrow({
        where: { name },
      });

      if (!item) {
        throw new NotFoundError(`Entity with name ${name} not found`);
      }
      return Promise.resolve(ProductModelMapper.toEntity(item));
    } catch (error) {
      throw new FailedConnectionError(
        'An error occurred while connecting to the database',
      );
    }
  }

  async search(
    props: ProductRepository.SearchInput,
  ): Promise<ProductRepository.SearchOutput> {
    const sortable = props.sort
      ? this.sortableFields.includes(props.sort)
      : false;
    const orderByField = sortable ? props.sort : 'createdAt';
    const orderByDir = sortable ? props.sortDir : 'desc';

    const counter = this.prisma.product.count({
      ...(props.filter && {
        where: {
          name: {
            contains: props.filter,
            mode: 'insensitive',
          },
        },
      }),
    });

    const models = this.prisma.product.findMany({
      ...(props.filter && {
        where: {
          name: {
            contains: props.filter,
            mode: 'insensitive',
          },
        },
        orderBy: {
          [orderByField as string]: orderByDir,
        },
        skip:
          props.page && props.page > 0 ? (props.page - 1) * props.perPage : 1,
        take: props.perPage && props.perPage > 0 ? props.perPage : 15,
      }),
    });
    const items = new ProductRepository.SearchOutput({
      items: (await models).map(model => ProductModelMapper.toEntity(model)),
      total: await counter,
      currentPage: props.page,
      perPage: props.perPage,
      sort: orderByField,
      sortDir: orderByDir,
      filter: props.filter,
    });
    return items;
  }
  async insert(entity: ProductEntity): Promise<void> {
    try {
      await this.prisma.product.create({
        data: {
          id: entity.id,
          name: entity.name,
          description: entity.description,
          price: entity.price,
          stock: entity.stock,
          category: entity.category,
        },
      });
    } catch (error) {
      throw new FailedConnectionError(
        'An error occurred while inserting the item',
      );
    }
  }
  async findById(id: string): Promise<ProductEntity | null> {
    return this.findItem(id);
  }
  async findAll(): Promise<ProductEntity[]> {
    try {
      const items = await this.prisma.product.findMany();
      const mappedItems: ProductEntity[] = items.map(item =>
        ProductModelMapper.toEntity(item),
      );
      return mappedItems;
    } catch (error) {
      throw new FailedConnectionError(
        'An error occurred while retrieving all items',
      );
    }
  }
  async update(entity: ProductEntity): Promise<void> {
    try {
      await this.findItem(entity.id);
      await this.prisma.product.update({
        where: { id: entity.id },
        data: {
          name: entity.name,
          description: entity.description,
          price: entity.price,
          stock: entity.stock,
          category: entity.category,
        },
      });
    } catch (error) {
      throw new FailedConnectionError(
        'An error occurred while updating the item',
      );
    }
  }
  async delete(id: string): Promise<void> {
    try {
      await this.findItem(id);
      await this.prisma.product.delete({
        where: { id },
      });
    } catch (error) {
      throw new FailedConnectionError(
        'An error occurred while deleting the item',
      );
    }
  }

  protected async findItem(id: string): Promise<ProductEntity> {
    try {
      const item = await this.prisma.product.findUnique({
        where: { id },
      });

      if (!item) {
        throw new NotFoundError('Item not found');
      }
      return ProductModelMapper.toEntity(item);
    } catch (error) {
      throw new FailedConnectionError(
        'An error occurred while finding the item',
      );
    }
  }
}
