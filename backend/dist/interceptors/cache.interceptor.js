"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheInterceptor = void 0;
const tslib_1 = require("tslib");
const core_1 = require("@loopback/core");
const metadata_1 = require("@loopback/metadata");
const rest_1 = require("@loopback/rest");
const cache_service_1 = require("../services/cache.service");
const cacheable_decorator_1 = require("../decorators/cacheable.decorator");
let CacheInterceptor = class CacheInterceptor {
    constructor(cacheService) {
        this.cacheService = cacheService;
    }
    value() {
        return this.intercept.bind(this);
    }
    async intercept(ctx, next) {
        var _a, _b, _c, _d;
        const metadata = metadata_1.MetadataInspector.getMethodMetadata(cacheable_decorator_1.CACHE_METADATA_KEY, ctx.target, ctx.methodName);
        if (!metadata) {
            return next();
        }
        // Grab the HTTP Request to read the query parameters
        const request = await ctx.get(rest_1.RestBindings.Http.REQUEST);
        const query = request.query || {};
        const keyParts = metadata.queryKeys.map(k => {
            const value = query[k];
            return `${k}:${this.normalize(value)}`;
        });
        const prefix = (_b = (_a = metadata.options) === null || _a === void 0 ? void 0 : _a.prefix) !== null && _b !== void 0 ? _b : ctx.methodName;
        const cacheKey = `${prefix}:${keyParts.join(':')}`;
        const cached = await this.cacheService.get(cacheKey);
        if (cached) {
            console.log(`Cache HIT: ${cacheKey}`);
            return cached;
        }
        console.log(`Cache MISS: ${cacheKey}`);
        const result = await next();
        await this.cacheService.set(cacheKey, result, (_d = (_c = metadata.options) === null || _c === void 0 ? void 0 : _c.ttl) !== null && _d !== void 0 ? _d : 300);
        return result;
    }
    normalize(value) {
        if (value === undefined || value === null)
            return '';
        if (typeof value === 'string')
            return value.trim().toLowerCase();
        return String(value);
    }
};
exports.CacheInterceptor = CacheInterceptor;
exports.CacheInterceptor = CacheInterceptor = tslib_1.__decorate([
    tslib_1.__param(0, (0, core_1.inject)('services.CacheService')),
    tslib_1.__metadata("design:paramtypes", [cache_service_1.CacheService])
], CacheInterceptor);
//# sourceMappingURL=cache.interceptor.js.map