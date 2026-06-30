import { Interceptor, InvocationContext, InvocationResult, Next, Provider } from '@loopback/core';
import { CacheService } from '../services/cache.service';
export declare class CacheInterceptor implements Provider<Interceptor> {
    private cacheService;
    constructor(cacheService: CacheService);
    value(): (ctx: InvocationContext, next: Next) => Promise<any>;
    intercept(ctx: InvocationContext, next: Next): Promise<InvocationResult>;
    private normalize;
}
