import {inject} from '@loopback/core';
import {RedisDataSource} from '../datasources';

export class CacheService {
  constructor(
    @inject('datasources.redis')
    private redisDataSource: RedisDataSource,
  ) { }

  async get<T>(key: string): Promise<T | null> {
    const value = await this.redisDataSource.execute('get', [key]) as string | null;
    if (!value) return null;
    return JSON.parse(value) as T;
  }

  async set<T>(key: string, value: T, ttlInSeconds = 3600): Promise<void> {
    await this.redisDataSource.execute(
      'set',
      [key, JSON.stringify(value), 'EX', ttlInSeconds],
    );
  }

  async flushDB() {
    await this.redisDataSource.execute('flushdb', []);
  }
}
