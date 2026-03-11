import { CreateProductUseCase } from '@/products/application/usecases/createProduct.usecase';

export class CreateProductDto implements CreateProductUseCase.Input {
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
}
