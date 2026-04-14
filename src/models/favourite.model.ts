import {Entity, model, property, belongsTo} from '@loopback/repository';
import {User} from './user.model';
import {Book} from './book.model';

@model({
  settings: {
    mongodb: {collection: 'favourite'}
  }
})
export class Favourite extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @belongsTo(() => User)
  userId: string;

  @belongsTo(() => Book)
  bookId: string;

  constructor(data?: Partial<Favourite>) {
    super(data);
  }
}

export interface FavouriteRelations {
  // describe navigational properties here
}

export type FavouriteWithRelations = Favourite & FavouriteRelations;
