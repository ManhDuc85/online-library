import { CronJob } from '@loopback/cron';
import { CategoryStatRepository } from '../repositories';
import { CacheService } from '../services/cache.service';
export declare class DailyStatsSyncJob extends CronJob {
    categoryStatRepository: CategoryStatRepository;
    cacheService: CacheService;
    constructor(categoryStatRepository: CategoryStatRepository, cacheService: CacheService);
    syncRedisToMongo(): Promise<void>;
}
