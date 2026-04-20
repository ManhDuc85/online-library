import {Provider, ValueOrPromise} from '@loopback/core';
import Redis from 'ioredis';

export class RedisProvider implements Provider<Redis> {
  private client: Redis;

  constructor() {
    this.client = new Redis(
      process.env.REDIS_URL || 'redis://127.0.0.1:6379',
      {
        maxRetriesPerRequest: 3,
        retryStrategy: times => Math.min(times * 50, 2000),
      }
    );

    this.client.on('connect', () => console.log('Redis connected'));
    this.client.on('error', err => console.error('Redis error', err));
  }

  value(): ValueOrPromise<Redis> {
    return this.client;
  }
}
