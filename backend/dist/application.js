"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnlineLibraryApplication = void 0;
const tslib_1 = require("tslib");
const authentication_1 = require("@loopback/authentication");
const authentication_jwt_1 = require("@loopback/authentication-jwt");
const boot_1 = require("@loopback/boot");
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const rest_explorer_1 = require("@loopback/rest-explorer");
const service_proxy_1 = require("@loopback/service-proxy");
const path_1 = tslib_1.__importDefault(require("path"));
const config_1 = require("./config");
const datasources_1 = require("./datasources");
const cache_interceptor_1 = require("./interceptors/cache.interceptor");
const redis_key_1 = require("./keys/redis.key");
const sequence_1 = require("./middlewares/sequence");
const redis_provider_1 = require("./providers/redis.provider");
const cache_service_1 = require("./services/cache.service");
const monitorView_interceptor_1 = require("./interceptors/monitorView.interceptor");
const cron_1 = require("@loopback/cron");
const daily_stats_job_1 = require("./jobs/daily-stats.job");
class OnlineLibraryApplication extends (0, boot_1.BootMixin)((0, service_proxy_1.ServiceMixin)((0, repository_1.RepositoryMixin)(rest_1.RestApplication))) {
    constructor(options = {}) {
        super(options);
        this.sequence(sequence_1.MySequence);
        this.static('/', path_1.default.join(__dirname, '../public'));
        this.configure(rest_explorer_1.RestExplorerBindings.COMPONENT).to({
            path: '/explorer',
        });
        this.component(rest_explorer_1.RestExplorerComponent);
        this.component(authentication_1.AuthenticationComponent);
        this.component(authentication_jwt_1.JWTAuthenticationComponent);
        this.component(cron_1.CronComponent);
        this.bind(authentication_jwt_1.TokenServiceBindings.TOKEN_SECRET).to(config_1.JWT_SECRET);
        this.dataSource(datasources_1.MongodbDataSource, authentication_jwt_1.UserServiceBindings.DATASOURCE_NAME);
        this.service(cache_service_1.CacheService);
        this.bind(redis_key_1.RedisBindings.CLIENT).toProvider(redis_provider_1.RedisProvider);
        this.bind('interceptors.CacheInterceptor').toProvider(cache_interceptor_1.CacheInterceptor);
        this.bind('interceptors.MonitorViewInterceptor').toProvider(monitorView_interceptor_1.MonitorViewInterceptor);
        this.add((0, core_1.createBindingFromClass)(daily_stats_job_1.DailyStatsSyncJob));
        this.projectRoot = __dirname;
        this.bootOptions = {
            controllers: {
                dirs: ['controllers'],
                extensions: ['.controller.js'],
                nested: true,
            },
        };
    }
}
exports.OnlineLibraryApplication = OnlineLibraryApplication;
//# sourceMappingURL=application.js.map