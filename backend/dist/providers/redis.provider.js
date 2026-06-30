"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisProvider = void 0;
const tslib_1 = require("tslib");
const ioredis_1 = tslib_1.__importDefault(require("ioredis"));
class RedisProvider {
    constructor() {
        this.client = new ioredis_1.default(process.env.REDIS_URL || 'redis://127.0.0.1:6379', {
            maxRetriesPerRequest: 3,
            retryStrategy: times => Math.min(times * 50, 2000),
        });
        this.client.on('connect', () => console.log('Redis connected'));
        this.client.on('error', err => console.error('Redis error', err));
    }
    value() {
        return this.client;
    }
}
exports.RedisProvider = RedisProvider;
//# sourceMappingURL=redis.provider.js.map