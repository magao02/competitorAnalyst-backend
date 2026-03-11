import { ProductEntity } from '@/products/domain/entities/product.entity';
import { ValidationError } from '@/shared/domain/errors/validation-error';
import { Product } from '@prisma/client';

export class ProductModelMapper {
  static toEntity(model: Product) {
    const data = {
      name: model.name,
      description: model.description,
      price: Number(model.price),
      stock: model.stock,
      category: model.category,
    };

    try {
      return new ProductEntity(data, model.id);
    } catch {
      throw new ValidationError('An entity could not be loaded');
    }
  }
}
