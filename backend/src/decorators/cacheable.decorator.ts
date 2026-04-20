import {
  intercept,
  MetadataAccessor,
  MethodDecoratorFactory,
} from '@loopback/core';

export interface CacheMetadata {
  queryKeys: string[];
  options?: {ttl?: number; prefix?: string};
}

export const CACHE_METADATA_KEY = MetadataAccessor.create<
  CacheMetadata,
  MethodDecorator
>('metadata.cacheable');

export function cacheable(
  queryKeys: string[],
  options?: {ttl?: number; prefix?: string},
) {
  return function (
    target: object,
    method: string,
    descriptor: TypedPropertyDescriptor<any>,
  ) {
    MethodDecoratorFactory.createDecorator<CacheMetadata>(
      CACHE_METADATA_KEY,
      {queryKeys, options},
    )(target, method, descriptor);

    intercept('interceptors.CacheInterceptor')(target, method, descriptor);
  };
}
