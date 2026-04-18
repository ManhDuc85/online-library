import {BootMixin} from '@loopback/boot';
import {ApplicationConfig} from '@loopback/core';
import {
  RestExplorerBindings,
  RestExplorerComponent,
} from '@loopback/rest-explorer';
import {RepositoryMixin} from '@loopback/repository';
import {RestApplication} from '@loopback/rest';
import {ServiceMixin} from '@loopback/service-proxy';
import path from 'path';
import {MySequence} from './middlewares/sequence';
import {AuthenticationComponent} from '@loopback/authentication';
import {
  JWTAuthenticationComponent,
  TokenServiceBindings,
  UserServiceBindings,
} from '@loopback/authentication-jwt';
import {MongodbDataSource} from './datasources';
import {JWT_SECRET} from './config';
import {CacheService} from './services/cache.service';
import {RedisProvider} from './providers/redis.provider';
import {RedisBindings} from './keys/redis.key';
import {CacheInterceptor} from './interceptors/cache.interceptor';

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

    this.bind(TokenServiceBindings.TOKEN_SECRET).to(JWT_SECRET);

    this.dataSource(MongodbDataSource, UserServiceBindings.DATASOURCE_NAME);
    this.service(CacheService);
    this.bind(RedisBindings.CLIENT).toProvider(RedisProvider);
    this.bind('interceptors.CacheInterceptor').toProvider(CacheInterceptor);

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
