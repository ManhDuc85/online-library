import {AuthenticationComponent} from '@loopback/authentication';
import {
  JWTAuthenticationComponent,
  TokenServiceBindings,
  UserServiceBindings,
} from '@loopback/authentication-jwt';
import {BootMixin} from '@loopback/boot';
import {ApplicationConfig, createBindingFromClass} from '@loopback/core';
import {RepositoryMixin} from '@loopback/repository';
import {RestApplication} from '@loopback/rest';
import {
  RestExplorerBindings,
  RestExplorerComponent,
} from '@loopback/rest-explorer';
import {ServiceMixin} from '@loopback/service-proxy';
import path from 'path';
import {JWT_SECRET} from './config';
import {MongodbDataSource} from './datasources';
import {CacheInterceptor} from './interceptors/cache.interceptor';
import {RedisBindings} from './keys/redis.key';
import {MySequence} from './middlewares/sequence';
import {RedisProvider} from './providers/redis.provider';
import {CacheService} from './services/cache.service';
import {MonitorViewInterceptor} from './interceptors/monitorView.interceptor';
import {CronComponent} from '@loopback/cron';
import {DailyStatsSyncJob} from './jobs/daily-stats.job';

export {ApplicationConfig};

export class OnlineLibraryApplication extends BootMixin(
  ServiceMixin(RepositoryMixin(RestApplication)),
) {
  constructor(options: ApplicationConfig = {}) {
    super(options);

    this.sequence(MySequence);

    this.static('/', path.join(__dirname, '../public'));

    this.configure(RestExplorerBindings.COMPONENT).to({
      path: '/explorer',
    });
    this.component(RestExplorerComponent);
    this.component(AuthenticationComponent);
    this.component(JWTAuthenticationComponent);
    this.component(CronComponent);

    this.bind(TokenServiceBindings.TOKEN_SECRET).to(JWT_SECRET);

    this.dataSource(MongodbDataSource, UserServiceBindings.DATASOURCE_NAME);
    this.service(CacheService);
    this.bind(RedisBindings.CLIENT).toProvider(RedisProvider);
    this.bind('interceptors.CacheInterceptor').toProvider(CacheInterceptor);
    this.bind('interceptors.MonitorViewInterceptor').toProvider(MonitorViewInterceptor)

    this.add(createBindingFromClass(DailyStatsSyncJob));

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
