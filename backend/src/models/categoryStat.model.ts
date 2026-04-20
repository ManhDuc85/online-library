import {Entity, model, property} from '@loopback/repository';

@model({
  settings: {
    mongodb: {collection: 'statistic'}
  }
})
export class CategoryStat extends Entity {
  @property({type: 'string', id: true, generated: true})
  id?: string;

  @property({type: 'string', required: true})
  category: string;

  @property({type: 'number', default: 0})
  viewCount: number;

  @property({type: 'date', required: true})
  date: Date;
}

export interface CategoryStatRelations {
  // describe navigational properties here
}

export type CategoryStatWithRelations = CategoryStat & CategoryStatRelations;
