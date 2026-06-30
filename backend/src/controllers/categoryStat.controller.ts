// src/controllers/category-stat.controller.ts
import {repository} from '@loopback/repository';
import {get, getModelSchemaRef} from '@loopback/rest';
import {CategoryStat} from '../models/categoryStat.model';
import {CategoryStatRepository} from '../repositories';

export class CategoryStatController {
  constructor(
    @repository(CategoryStatRepository)
    public categoryStatRepository: CategoryStatRepository,
  ) { }

  @get('/category-stats/recent', {
    responses: {
      '200': {
        description: 'Array of CategoryStat for the last 30 minutes',
        content: {
          'application/json': {
            schema: {
              type: 'array',
              items: getModelSchemaRef(CategoryStat),
            },
          },
        },
      },
    },
  })
  async getRecentStats(): Promise<CategoryStat[]> {
    const thirtyMinutesAgo = new Date();
    thirtyMinutesAgo.setMinutes(thirtyMinutesAgo.getMinutes() - 30);

    return this.categoryStatRepository.find({
      where: {
        date: {gte: thirtyMinutesAgo}, //gte operator to select documents where the value of the specified field is greater than or equal to a specified value.
      },
      order: ['date ASC'],
    });
  }
}
