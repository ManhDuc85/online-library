import { MetadataAccessor } from '@loopback/core';
export interface CacheMetadata {
    queryKeys: string[];
    options?: {
        ttl?: number;
        prefix?: string;
    };
}
export declare const CACHE_METADATA_KEY: MetadataAccessor<CacheMetadata, MethodDecorator>;
export declare function cacheable(queryKeys: string[], options?: {
    ttl?: number;
    prefix?: string;
}): (target: object, method: string, descriptor: TypedPropertyDescriptor<any>) => void;
