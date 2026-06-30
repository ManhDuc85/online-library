"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cacheable = exports.CACHE_METADATA_KEY = void 0;
const core_1 = require("@loopback/core");
exports.CACHE_METADATA_KEY = core_1.MetadataAccessor.create('metadata.cacheable');
function cacheable(queryKeys, options) {
    return function (target, method, descriptor) {
        core_1.MethodDecoratorFactory.createDecorator(exports.CACHE_METADATA_KEY, { queryKeys, options })(target, method, descriptor);
        (0, core_1.intercept)('interceptors.CacheInterceptor')(target, method, descriptor);
    };
}
exports.cacheable = cacheable;
//# sourceMappingURL=cacheable.decorator.js.map