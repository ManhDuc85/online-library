import { CategoryStat } from '../models/categoryStat.model';
import { CategoryStatRepository } from '../repositories';
export declare class CategoryStatController {
    categoryStatRepository: CategoryStatRepository;
    constructor(categoryStatRepository: CategoryStatRepository);
    getRecentStats(): Promise<CategoryStat[]>;
}
