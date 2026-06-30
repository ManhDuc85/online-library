import {
  inject,
  Interceptor,
  InvocationContext,
  InvocationResult,
  Next,
  Provider,
} from '@loopback/core';
import {MetadataInspector} from '@loopback/metadata';
import {MONITOR_VIEW_METADATA_KEY} from '../decorators/monitorView.decorator';
import {CacheService} from '../services/cache.service';
import {Book} from '../interfaces/book';

export class MonitorViewInterceptor implements Provider<Interceptor> {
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

    const result = await next() as Book;


    const metadata = MetadataInspector.getMethodMetadata<boolean>(
      MONITOR_VIEW_METADATA_KEY,
      ctx.target,
      ctx.methodName,
    );

    if (metadata && result && result.category) {
      const hashKey = 'stats:monitor';

      this.cacheService.hashIncrBy(hashKey, result.category, 1);
      console.log(`Update ${ctx.methodName} ${hashKey}:${result.category}`)
    }

    return result;
  }
}
