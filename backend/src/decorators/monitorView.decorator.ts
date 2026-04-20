import {
  MetadataAccessor,
  MethodDecoratorFactory,
  intercept,
} from '@loopback/core';

export const MONITOR_VIEW_METADATA_KEY = MetadataAccessor.create<
  boolean,
  MethodDecorator
>('metadata monitorView');

export function monitorView() {
  return function (target: object, method: string, descriptor: TypedPropertyDescriptor<any>) {
    MethodDecoratorFactory.createDecorator<boolean>(
      MONITOR_VIEW_METADATA_KEY,
      true, // Turn on tracking changes
    )(target, method, descriptor);

    intercept('interceptors.MonitorViewInterceptor')(target, method, descriptor);
  };
}
