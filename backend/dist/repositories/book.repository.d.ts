import { Getter } from '@loopback/core';
import { DefaultCrudRepository, BelongsToAccessor } from '@loopback/repository';
import { MongodbDataSource } from '../datasources';
import { Book, BookRelations } from '../models/book.model';
import { User } from '../models';
import { UserRepository } from './user.repository';
export declare class BookRepository extends DefaultCrudRepository<Book, typeof Book.prototype.id, BookRelations> {
    protected userRepositoryGetter: Getter<UserRepository>;
    readonly user: BelongsToAccessor<User, typeof Book.prototype.id>;
    constructor(dataSource: MongodbDataSource, userRepositoryGetter: Getter<UserRepository>);
}
