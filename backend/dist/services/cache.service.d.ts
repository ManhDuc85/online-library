import Redis from 'ioredis';
export declare class CacheService {
    private redis;
    constructor(redis: Redis);
    get<T>(key: string): Promise<T | null>;
    set<T>(key: string, value: T, ttlInSeconds?: number): Promise<void>;
    delete(key: string): Promise<void>;
    hashIncrBy(key: string, field: string, increment: number): Promise<void>;
    hashGetAll<T>(key: string): Promise<T | null>;
    hashReset(key: string, field: string): Promise<void>;
    deleteByPattern(pattern: string): Promise<void>;
}
