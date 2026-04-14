import {belongsTo, Entity, model, property} from '@loopback/repository';
import {User} from './user.model';

@model({
  settings: {
    mongodb: {collection: 'books'}
  }
})
export class Book extends Entity {

  @property({
    type: 'string',
    id: true,
    generated: true
  })
  id?: string;

  @property({
    type: 'string',
    required: true,
  })
  title: string;

  @property({
    type: 'string',
    required: false,
  })
  author: string;

  @property({
    type: 'string',
  })
  description?: string;
  @property({
    type: 'string',
    required: true,
  })
  fileUrl?: string;

  @property({
    type: 'string',
  })
  coverUrl?: string;

  @belongsTo(() => User)
  userId: string;

  constructor(data: Partial<Book>) {
    super(data);
  }
}

export interface BookRelations {
  // describe navigational properties here
}

export type BookWithRelations = Book & BookRelations;
