import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongodbDataSource} from '../datasources';
import {CategoryStat, CategoryStatRelations} from '../models/categoryStat.model';

export class CategoryStatRepository extends DefaultCrudRepository<
  CategoryStat,
  typeof CategoryStat.prototype.id,
  CategoryStatRelations
> {
  constructor(
    @inject('datasources.mongodb') dataSource: MongodbDataSource,
  ) {
    super(CategoryStat, dataSource);
  }
}
