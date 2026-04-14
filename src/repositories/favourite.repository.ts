import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, BelongsToAccessor} from '@loopback/repository';
import {MongodbDataSource} from '../datasources';
import {Favourite, FavouriteRelations} from '../models/favourite.model';
import {User, Book} from '../models';
import {UserRepository} from './user.repository';
import {BookRepository} from './book.repository';

export class FavouriteRepository extends DefaultCrudRepository<
  Favourite,
  typeof Favourite.prototype.id,
  FavouriteRelations
> {

  public readonly user: BelongsToAccessor<User, typeof Favourite.prototype.id>;

  public readonly book: BelongsToAccessor<Book, typeof Favourite.prototype.id>;

  constructor(
    @inject('datasources.mongodb') dataSource: MongodbDataSource, @repository.getter('UserRepository') protected userRepositoryGetter: Getter<UserRepository>, @repository.getter('BookRepository') protected bookRepositoryGetter: Getter<BookRepository>,
  ) {
    super(Favourite, dataSource);
    this.book = this.createBelongsToAccessorFor('book', bookRepositoryGetter,);
    this.registerInclusionResolver('book', this.book.inclusionResolver);
    this.user = this.createBelongsToAccessorFor('user', userRepositoryGetter,);
    this.registerInclusionResolver('user', this.user.inclusionResolver);
  }
}
