import { MetadataAccessor } from '@loopback/core';
export declare const MONITOR_VIEW_METADATA_KEY: MetadataAccessor<boolean, MethodDecorator>;
export declare function monitorView(): (target: object, method: string, descriptor: TypedPropertyDescriptor<any>) => void;
