import { UpdateProductUseCase } from '@/products/application/usecases/updateProduct.usecase';
import { ProductOutput } from '@/products/application/dtos/ProductOutput';

export class UpdateProductDto implements Omit<
  UpdateProductUseCase.Input,
  'id'
> {
  data: Partial<ProductOutput> & { id: string };
}
