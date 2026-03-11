import { ProductEntity } from '@/products/domain/entities/product.entity';

export type ProductOutput = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
};

export class ProductOutputMapper {
  static toOutput(entity: ProductEntity): ProductOutput {
    return entity.toJSON();
  }
}
