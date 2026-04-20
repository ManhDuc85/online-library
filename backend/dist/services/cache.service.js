"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheService = void 0;
const tslib_1 = require("tslib");
const core_1 = require("@loopback/core");
const ioredis_1 = tslib_1.__importDefault(require("ioredis"));
const redis_key_1 = require("../keys/redis.key");
let CacheService = class CacheService {
    constructor(redis) {
        this.redis = redis;
    }
    async get(key) {
        const value = await this.redis.get(key);
        if (!value)
            return null;
        try {
            return JSON.parse(value);
        }
        catch (_a) {
            return null;
        }
    }
    async set(key, value, ttlInSeconds) {
        const payload = JSON.stringify(value);
        if (ttlInSeconds) {
            await this.redis.set(key, payload, 'EX', ttlInSeconds);
        }
        else {
            await this.redis.set(key, payload);
        }
    }
    async delete(key) {
        await this.redis.del(key);
    }
    async hashIncrBy(key, field, increment) {
        this.redis.hincrby(key, field, increment);
    }
    async hashGetAll(key) {
        const data = await this.redis.hgetall(key);
        if (typeof data !== 'object' || data === null) {
            return null;
        }
        if (Object.keys(data).length === 0) {
            return null;
        }
        return data;
    }
    async hashReset(key, field) {
        await this.redis.hset(key, field, 0);
    }
    async deleteByPattern(pattern) {
        let cursor = '0';
        do {
            const [nextCursor, keys] = await this.redis.scan(cursor, 'MATCH', pattern, 'COUNT', 100);
            cursor = nextCursor;
            if (keys.length > 0) {
                await this.redis.del(...keys);
            }
        } while (cursor !== '0');
    }
};
exports.CacheService = CacheService;
exports.CacheService = CacheService = tslib_1.__decorate([
    (0, core_1.injectable)({ scope: core_1.BindingScope.SINGLETON }),
    tslib_1.__param(0, (0, core_1.inject)(redis_key_1.RedisBindings.CLIENT)),
    tslib_1.__metadata("design:paramtypes", [ioredis_1.default])
], CacheService);
//# sourceMappingURL=cache.service.js.map