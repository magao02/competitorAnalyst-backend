export class InsufficientStockError extends Error {
  constructor(public message: string) {
    super(message);
    this.name = 'InsufficientStockError';
  }
}
