/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Entity } from '../entities/entity';
import { NotFoundError } from '../errors/not-found-error';
import { RepositoryInterface } from './repository-contract';

export abstract class InMemoryRepository<
  E extends Entity,
> implements RepositoryInterface<E> {
  protected items: E[] = [];

  async insert(entity: E): Promise<void> {
    this.items.push(entity);
    return Promise.resolve();
  }

  async findById(id: string): Promise<E> {
    return this.findItem(id);
  }

  async findAll(): Promise<E[]> {
    return Promise.resolve(this.items);
  }

  async update(entity: E): Promise<void> {
    await this.findItem(entity.id);
    const index = this.items.findIndex(item => item.id === entity.id);
    this.items[index] = entity;
    return Promise.resolve();
  }

  async delete(id: string): Promise<void> {
    await this.findItem(id);
    this.items = this.items.filter(item => item.id !== id);
    return Promise.resolve();
  }

  protected async findItem(id: string): Promise<E> {
    const item = this.items.find(item => (item as any).id === id);
    if (!item) {
      throw new NotFoundError(`Entity with id ${id} not found`);
    }
    return Promise.resolve(item);
  }
}
