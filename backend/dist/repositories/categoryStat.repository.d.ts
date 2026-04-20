import { DefaultCrudRepository } from '@loopback/repository';
import { MongodbDataSource } from '../datasources';
import { CategoryStat, CategoryStatRelations } from '../models/categoryStat.model';
export declare class CategoryStatRepository extends DefaultCrudRepository<CategoryStat, typeof CategoryStat.prototype.id, CategoryStatRelations> {
    constructor(dataSource: MongodbDataSource);
}
