"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MonitorViewInterceptor = void 0;
const tslib_1 = require("tslib");
const core_1 = require("@loopback/core");
const metadata_1 = require("@loopback/metadata");
const monitorView_decorator_1 = require("../decorators/monitorView.decorator");
const cache_service_1 = require("../services/cache.service");
let MonitorViewInterceptor = class MonitorViewInterceptor {
    constructor(cacheService) {
        this.cacheService = cacheService;
    }
    value() {
        return this.intercept.bind(this);
    }
    async intercept(ctx, next) {
        const result = await next();
        const metadata = metadata_1.MetadataInspector.getMethodMetadata(monitorView_decorator_1.MONITOR_VIEW_METADATA_KEY, ctx.target, ctx.methodName);
        if (metadata && result && result.category) {
            const hashKey = 'stats:monitor';
            this.cacheService.hashIncrBy(hashKey, result.category, 1);
            console.log(`Update ${ctx.methodName} ${hashKey}:${result.category}`);
        }
        return result;
    }
};
exports.MonitorViewInterceptor = MonitorViewInterceptor;
exports.MonitorViewInterceptor = MonitorViewInterceptor = tslib_1.__decorate([
    tslib_1.__param(0, (0, core_1.inject)('services.CacheService')),
    tslib_1.__metadata("design:paramtypes", [cache_service_1.CacheService])
], MonitorViewInterceptor);
//# sourceMappingURL=monitorView.interceptor.js.map