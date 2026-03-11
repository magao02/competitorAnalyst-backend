import { Entity } from '@/shared/domain/entities/entity';

export type ProductProps = {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
};

export class ProductEntity extends Entity<ProductProps> {
  constructor(props: ProductProps, id?: string) {
    super(props, id);
    this.validateProps(props);
  }

  get name(): string {
    return this.props.name;
  }

  get description(): string {
    return this.props.description;
  }

  get category(): string {
    return this.props.category;
  }

  get price(): number {
    return this.props.price;
  }

  get stock(): number {
    return this.props.stock;
  }

  update(changes: Partial<ProductProps>): void {
    const next: ProductProps = { ...this.props, ...changes };
    this.validateProps(next);

    if (changes.name !== undefined) this.rename(changes.name);
    if (changes.description !== undefined)
      this.changeDescription(changes.description);
    if (changes.category !== undefined) this.changeCategory(changes.category);
    if (changes.price !== undefined) this.changePrice(changes.price);
  }

  rename(newName: string): void {
    this.validateName(newName);
    this.props.name = newName;
  }
  changeDescription(newDescription: string): void {
    this.validateDescription(newDescription);
    this.props.description = newDescription;
  }

  changeCategory(newCategory: string): void {
    this.validateCategory(newCategory);
    this.props.category = newCategory;
  }

  changePrice(newPrice: number): void {
    this.validatePrice(newPrice);
    this.props.price = newPrice;
  }

  increaseStock(amount: number): void {
    this.validateStock(this.props.stock + amount);
    this.props.stock += amount;
  }

  decreaseStock(amount: number): void {
    this.validateStock(this.props.stock - amount);
    this.props.stock -= amount;
  }

  private validateProps(props: ProductProps): void {
    this.validateName(props.name);
    this.validateCategory(props.category);
    this.validateDescription(props.description);
    this.validatePrice(props.price);
    this.validateStock(props.stock);
  }

  private validateName(name: string): void {
    if (!name || name.trim().length === 0) {
      throw new Error('Nome do produto inválido');
    }
  }

  private validateCategory(category: string): void {
    if (!category || category.trim().length === 0) {
      throw new Error('Categoria inválida');
    }
  }

  private validatePrice(price: number): void {
    if (typeof price !== 'number' || price < 0) {
      throw new Error('Preço inválido');
    }
  }

  private validateStock(stock: number): void {
    if (!Number.isInteger(stock) || stock < 0) {
      throw new Error('Estoque inválido');
    }
  }
  private validateDescription(desc: string) {
    if (!desc || desc.trim().length < 5) {
      throw new Error('Descrição muito curta');
    }
  }
}
