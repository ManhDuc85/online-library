"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DailyStatsSyncJob = void 0;
const tslib_1 = require("tslib");
// src/jobs/daily-stats.job.ts
const core_1 = require("@loopback/core");
const cron_1 = require("@loopback/cron");
const repository_1 = require("@loopback/repository");
const repositories_1 = require("../repositories");
const cache_service_1 = require("../services/cache.service");
let DailyStatsSyncJob = class DailyStatsSyncJob extends cron_1.CronJob {
    constructor(categoryStatRepository, cacheService) {
        super({
            name: 'daily-redis-to-db-sync',
            onTick: async () => {
                await this.syncRedisToMongo();
            },
            cronTime: '* * * * *',
            start: true,
            timeZone: 'Asia/Ho_Chi_Minh',
        });
        this.categoryStatRepository = categoryStatRepository;
        this.cacheService = cacheService;
    }
    async syncRedisToMongo() {
        console.log('[CRON] Starting Daily Category Stats Sync...');
        try {
            const hashKey = 'stats:monitor';
            const categoryData = await this.cacheService.hashGetAll(hashKey);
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
        }
        catch (error) {
            console.error('[CRON] Failed to sync stats:', error);
        }
    }
};
exports.DailyStatsSyncJob = DailyStatsSyncJob;
exports.DailyStatsSyncJob = DailyStatsSyncJob = tslib_1.__decorate([
    (0, cron_1.cronJob)(),
    tslib_1.__param(0, (0, repository_1.repository)(repositories_1.CategoryStatRepository)),
    tslib_1.__param(1, (0, core_1.inject)('services.CacheService')),
    tslib_1.__metadata("design:paramtypes", [repositories_1.CategoryStatRepository,
        cache_service_1.CacheService])
], DailyStatsSyncJob);
//# sourceMappingURL=daily-stats.job.js.map