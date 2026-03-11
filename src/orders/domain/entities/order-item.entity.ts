export class OrderItem {
  constructor(
    public readonly productId: string,
    public readonly name: string,
    public readonly price: number,
    public quantity: number,
  ) {
    this.validate();
  }

  updateQuantity(qty: number) {
    if (qty <= 0) throw new Error('Quantidade inválida');
    this.quantity = qty;
  }

  get subtotal() {
    return this.price * this.quantity;
  }

  private validate() {
    if (this.quantity <= 0) throw new Error('Quantidade inválida');
    if (this.price < 0) throw new Error('Preço inválido');
  }
}
