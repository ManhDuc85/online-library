import { Getter } from '@loopback/core';
import { DefaultCrudRepository, HasManyRepositoryFactory } from '@loopback/repository';
import { MongodbDataSource } from '../datasources';
import { User, UserRelations } from '../models/user.model';
import { Book, Favourite } from '../models';
import { BookRepository } from './book.repository';
import { FavouriteRepository } from './favourite.repository';
export declare class UserRepository extends DefaultCrudRepository<User, typeof User.prototype.id, UserRelations> {
    protected bookRepositoryGetter: Getter<BookRepository>;
    protected favouriteRepositoryGetter: Getter<FavouriteRepository>;
    readonly books: HasManyRepositoryFactory<Book, typeof User.prototype.id>;
    readonly favourites: HasManyRepositoryFactory<Favourite, typeof User.prototype.id>;
    constructor(dataSource: MongodbDataSource, bookRepositoryGetter: Getter<BookRepository>, favouriteRepositoryGetter: Getter<FavouriteRepository>);
}
