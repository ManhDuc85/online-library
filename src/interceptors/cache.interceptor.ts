import {
  inject,
  Interceptor,
  InvocationContext,
  InvocationResult,
  Next,
  Provider,
} from '@loopback/core';
import {MetadataInspector} from '@loopback/metadata';
import {Request, RestBindings} from '@loopback/rest';
import {CacheService} from '../services/cache.service';
import {
  CACHE_METADATA_KEY,
  CacheMetadata,
} from '../decorators/cacheable.decorator';

export class CacheInterceptor implements Provider<Interceptor> {
  constructor(
    @inject('services.CacheService') private cacheService: CacheService,
  ) { }

  value() {
    return this.intercept.bind(this);
  }

  async intercept(
    ctx: InvocationContext,
    next: Next,
  ): Promise<InvocationResult> {

    console.log("🚨 1. INTERCEPTOR WOKE UP!");

    // Look for the ['q', 'page'] array left by the decorator
    const metadata = MetadataInspector.getMethodMetadata<CacheMetadata>(
      CACHE_METADATA_KEY,
      ctx.target,
      ctx.methodName,
    );

    console.log("🚨 2. METADATA FOUND:", metadata);
    // If this route doesn't have the @cacheable decorator, skip it!
    if (!metadata) {
      console.log("🚨 3. NO METADATA! Bypassing cache entirely.");
      return next();
    }

    // Grab the HTTP Request to read the query parameters
    const request = await ctx.get<Request>(RestBindings.Http.REQUEST);
    const query = request.query || {};

    const keyParts = metadata.queryKeys.map(k => {
      const value = (query as Record<string, unknown>)[k];
      return `${k}:${this.normalize(value)}`;
    });

    const prefix = metadata.options?.prefix ?? ctx.methodName;
    const cacheKey = `${prefix}:${keyParts.join(':')}`;

    const cached = await this.cacheService.get(cacheKey);
    if (cached) {
      console.log(`Cache HIT: ${cacheKey}`);
      return cached;
    }

    console.log(`Cache MISS: ${cacheKey}`);
    const result = await next();

    await this.cacheService.set(cacheKey, result, metadata.options?.ttl ?? 300);

    return result;
  }

  // Helper function to keep keys clean
  private normalize(value: unknown): string {
    if (value === undefined || value === null) return '';
    if (typeof value === 'string') return value.trim().toLowerCase();
    return String(value);
  }
}
