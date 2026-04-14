import {Entity, hasMany, model, property} from '@loopback/repository';
import {Book} from './book.model';
import {Favourite} from './favourite.model';

@model({
  settings: {
    mongodb: {collection: 'users'}
  }
})
export class User extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'string',
    required: true,
    index: {unique: true},
  })
  email: string;

  @property({
    type: 'string',
    required: true,
  })
  password: string;

  @hasMany(() => Book)
  books: Book[];

  @hasMany(() => Favourite)
  favourites: Favourite[];

  constructor(data?: Partial<User>) {
    super(data);
  }
}

export interface UserRelations {
  // describe navigational properties here
}

export type UserWithRelations = User & UserRelations;
