// src/jobs/daily-stats.job.ts
import {inject} from '@loopback/core';
import {cronJob, CronJob} from '@loopback/cron';
import {repository} from '@loopback/repository';

import {CategoryStatRepository} from '../repositories';
import {CacheService} from '../services/cache.service';

@cronJob()
export class DailyStatsSyncJob extends CronJob {
  constructor(
    @repository(CategoryStatRepository)
    public categoryStatRepository: CategoryStatRepository,

    @inject('services.CacheService')
    public cacheService: CacheService,
  ) {
    super({
      name: 'daily-redis-to-db-sync',
      onTick: async () => {
        await this.syncRedisToMongo();
      },
      cronTime: '* * * * *', // Runs every minute passed
      start: true, // Start the timer as soon as the server boots
      timeZone: 'Asia/Ho_Chi_Minh',
    });
  }

  async syncRedisToMongo() {
    console.log('[CRON] Starting Daily Category Stats Sync...');

    try {

      const hashKey = 'stats:monitor';
      const categoryData = await this.cacheService.hashGetAll(hashKey) as Record<string, string>;

      if (!categoryData) {
        console.log('[CRON] No category views to sync today.');
        return;
      }

      const categories = Object.keys(categoryData);
      if (categories.length === 0) {
        console.log('[CRON] No category views to sync today.');
        return;
      }

      for (const [categoryName, viewCountStr] of Object.entries(categoryData)) {

        await this.categoryStatRepository.create({
          category: categoryName,
          viewCount: Number(viewCountStr),
          date: new Date(),
        });

        console.log(`Synced: ${categoryName} (${viewCountStr} views)`);
      }

      for (const categoryName of categories) {
        await this.cacheService.hashReset(hashKey, categoryName);
      }

      console.log(`[CRON] Successfully synced and reset ${categories.length} categories!`);

    } catch (error) {
      console.error('[CRON] Failed to sync stats:', error);
    }
  }
}
