import {
  Count,
  CountSchema,
  Filter,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  getWhereSchemaFor,
  param,
  patch,
  post,
  requestBody,
} from '@loopback/rest';
import {
  User,
  Book,
} from '../models';
import {UserRepository} from '../repositories';
import {authenticate} from '@loopback/authentication';
import {inject} from '@loopback/core';
import {SecurityBindings, UserProfile, securityId} from '@loopback/security';
import {CacheService} from '../services/cache.service';

export class UserBookController {
  constructor(
    @repository(UserRepository)
    private userRepository: UserRepository,
    @inject('services.CacheService')
    private cacheService: CacheService,
  ) { }

  @authenticate('jwt')
  @get('/users/lib', {
    responses: {
      '200': {
        description: 'Get user uploaded books',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Book)},
          },
        },
      },
    },
  })
  async find(
    @inject(SecurityBindings.USER) currentUserProfile: UserProfile,
    @param.query.object('filter') filter?: Filter<Book>,
  ): Promise<Book[]> {
    const userId = currentUserProfile[securityId];
    return this.userRepository.books(userId).find(filter);
  }

  @authenticate('jwt')
  @post('/users/upload', {
    responses: {
      '200': {
        description: 'User upload book',
        content: {'application/json': {schema: getModelSchemaRef(Book)}},
      },
    },
  })
  async create(
    @inject(SecurityBindings.USER) currentUserProfile: UserProfile,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Book, {
            title: 'NewBookInUser',
            exclude: ['id', 'userId'],
          }),
        },
      },
    }) book: Omit<Book, 'id'>,
  ): Promise<Book> {

    await this.cacheService.flushDB();

    const userId = currentUserProfile[securityId];
    return this.userRepository.books(userId).create(book);
  }

  @del('/users/{id}/books', {
    responses: {
      '200': {
        description: 'User.Book DELETE success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async delete(
    @param.path.string('id') id: string,
    @param.query.object('where', getWhereSchemaFor(Book)) where?: Where<Book>,
  ): Promise<Count> {
    return this.userRepository.books(id).delete(where);
  }
}
