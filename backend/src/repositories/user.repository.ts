import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, HasManyRepositoryFactory} from '@loopback/repository';
import {MongodbDataSource} from '../datasources';
import {User, UserRelations} from '../models/user.model';
import {Book, Favourite} from '../models';
import {BookRepository} from './book.repository';
import {FavouriteRepository} from './favourite.repository';

export class UserRepository extends DefaultCrudRepository<
  User,
  typeof User.prototype.id,
  UserRelations
> {

  public readonly books: HasManyRepositoryFactory<Book, typeof User.prototype.id>;

  public readonly favourites: HasManyRepositoryFactory<Favourite, typeof User.prototype.id>;

  constructor(
    @inject('datasources.mongodb') dataSource: MongodbDataSource, @repository.getter('BookRepository') protected bookRepositoryGetter: Getter<BookRepository>, @repository.getter('FavouriteRepository') protected favouriteRepositoryGetter: Getter<FavouriteRepository>,
  ) {
    super(User, dataSource);
    this.favourites = this.createHasManyRepositoryFactoryFor('favourites', favouriteRepositoryGetter,);
    this.registerInclusionResolver('favourites', this.favourites.inclusionResolver);
    this.books = this.createHasManyRepositoryFactoryFor('books', bookRepositoryGetter,);
    this.registerInclusionResolver('books', this.books.inclusionResolver);
  }
}
