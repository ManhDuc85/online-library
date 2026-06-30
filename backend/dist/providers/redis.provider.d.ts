import { Provider, ValueOrPromise } from '@loopback/core';
import Redis from 'ioredis';
export declare class RedisProvider implements Provider<Redis> {
    private client;
    constructor();
    value(): ValueOrPromise<Redis>;
}
