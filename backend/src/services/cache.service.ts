import {BindingScope, inject, injectable} from '@loopback/core';
import Redis from 'ioredis';
import {RedisBindings} from '../keys/redis.key';

@injectable({scope: BindingScope.SINGLETON})
export class CacheService {
  constructor(
    @inject(RedisBindings.CLIENT)
    private redis: Redis,
  ) { }

  async get<T>(key: string): Promise<T | null> {
    const value = await this.redis.get(key);

    if (!value) return null;

    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }

  async set<T>(
    key: string,
    value: T,
    ttlInSeconds?: number,
  ): Promise<void> {
    const payload = JSON.stringify(value);

    if (ttlInSeconds) {
      await this.redis.set(key, payload, 'EX', ttlInSeconds);
    } else {
      await this.redis.set(key, payload);
    }
  }

  async delete(key: string): Promise<void> {
    await this.redis.del(key);
  }

  async hashIncrBy(key: string, field: string, increment: number): Promise<void> {
    this.redis.hincrby(key, field, increment);
  }

  async hashGetAll<T>(key: string): Promise<T | null> {
    const data = await this.redis.hgetall(key);

    if (typeof data !== 'object' || data === null) {
      return null;
    }

    if (Object.keys(data).length === 0) {
      return null;
    }

    return data as unknown as T;
  }

  async hashReset(key: string, field: string): Promise<void> {
    await this.redis.hset(key, field, 0);
  }

  async deleteByPattern(pattern: string): Promise<void> {
    let cursor = '0';

    do {
      const [nextCursor, keys] = await this.redis.scan(
        cursor,
        'MATCH',
        pattern,
        'COUNT',
        100,
      );

      cursor = nextCursor;

      if (keys.length > 0) {
        await this.redis.del(...keys);
      }

    } while (cursor !== '0');
  }
}
