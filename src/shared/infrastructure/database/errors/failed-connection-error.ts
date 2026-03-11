export class FailedConnectionError extends Error {
  constructor(public message: string) {
    super(message);
    this.name = 'FailedConnectionError';
  }
}
