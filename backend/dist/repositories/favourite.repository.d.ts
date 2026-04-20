import { Getter } from '@loopback/core';
import { DefaultCrudRepository, BelongsToAccessor } from '@loopback/repository';
import { MongodbDataSource } from '../datasources';
import { Favourite, FavouriteRelations } from '../models/favourite.model';
import { Book } from '../models';
import { BookRepository } from './book.repository';
export declare class FavouriteRepository extends DefaultCrudRepository<Favourite, typeof Favourite.prototype.id, FavouriteRelations> {
    protected bookRepositoryGetter: Getter<BookRepository>;
    readonly book: BelongsToAccessor<Book, typeof Favourite.prototype.id>;
    constructor(dataSource: MongodbDataSource, bookRepositoryGetter: Getter<BookRepository>);
}
