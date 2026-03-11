import { Entity } from '@/shared/domain/entities/entity';
import { InMemoryRepository } from '../in-memory.repository';
import { NotFoundError } from '../../errors/not-found-error';

type StubEntityProps = {
  name: string;
  price: number;
};

class StubEntity extends Entity<StubEntityProps> {}

class StubInMemoryRepository extends InMemoryRepository<StubEntity> {}

describe('InMemoryRepository unit tests', () => {
  let sut: StubInMemoryRepository;

  beforeEach(() => {
    sut = new StubInMemoryRepository();
  });

  it('Should inserts a new entity', async () => {
    const entity = new StubEntity({ name: 'test name', price: 50 });
    await sut.insert(entity);
    const allEntities = await sut.findAll();
    expect(entity.toJSON()).toStrictEqual(allEntities[0].toJSON());
  });

  it('Should find an entity by id', async () => {
    const entity = new StubEntity({ name: 'test name', price: 50 });
    await sut.insert(entity);
    const found = await sut.findById(entity.id);
    expect(found.toJSON()).toStrictEqual(entity.toJSON());
  });

  it('Should return all entities', async () => {
    const e1 = new StubEntity({ name: 'a', price: 10 });
    const e2 = new StubEntity({ name: 'b', price: 20 });
    await sut.insert(e1);
    await sut.insert(e2);
    const all = await sut.findAll();
    expect(all.map(i => i.toJSON())).toStrictEqual(
      [e1, e2].map(i => i.toJSON()),
    );
  });

  it('Should update an entity', async () => {
    const entity = new StubEntity({ name: 'test name', price: 50 });
    await sut.insert(entity);
    const entityUpdated = new StubEntity(
      { name: 'updated', price: 10 },
      entity._id,
    );
    await sut.update(entityUpdated);
    const found = await sut.findById(entity.id);
    expect(found.toJSON()).toStrictEqual(entityUpdated.toJSON());
  });

  it('Should delete an entity', async () => {
    const entity = new StubEntity({ name: 'test name', price: 50 });
    await sut.insert(entity);
    await sut.delete(entity.id);
    const allEntities = await sut.findAll();
    expect(allEntities.length).toBe(0);
  });

  it('Should throw NotFoundError when entity not found', async () => {
    await expect(sut.findById('fake-id')).rejects.toBeInstanceOf(NotFoundError);
  });
});
