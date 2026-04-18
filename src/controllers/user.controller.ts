import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  post,
  param,
  get,
  getModelSchemaRef,
  patch,
  put,
  del,
  requestBody,
  response,
  HttpErrors,
} from '@loopback/rest';
import {Book, User} from '../models';
import {UserRepository} from '../repositories';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import {authenticate} from '@loopback/authentication';
import {SecurityBindings, UserProfile, securityId} from '@loopback/security';
import {inject} from '@loopback/core';
import {JWT_SECRET} from '../config';
import {CacheService} from '../services/cache.service';

export class UserController {
  constructor(
    @repository(UserRepository)
    public userRepository: UserRepository,
    @inject('services.CacheService')
    private cacheService: CacheService,
  ) { }

  @post('/users/login')
  @response(200, {
    description: 'JWT Token for Authentication',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            token: {type: 'string'},
          },
        },
      },
    },
  })
  async login(
    @requestBody({
      content: {
        'application/json': {
          schema: {
            type: 'object',
            required: ['email', 'password'],
            properties: {
              email: {type: 'string'},
              password: {type: 'string'},
            },
          },
        },
      },
    })
    credentials: {email: string; password: string},
  ): Promise<{token: string}> {

    const user = await this.userRepository.findOne({
      where: {email: credentials.email},
    });

    if (!user) {
      throw new HttpErrors.Unauthorized('Invalid email or password');
    }

    const passwordMatched = await bcrypt.compare(
      credentials.password,
      user.password,
    );

    if (!passwordMatched) {
      throw new HttpErrors.Unauthorized('Invalid email or password');
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      JWT_SECRET,
      {expiresIn: '24h'},
    );

    return {token};
  }

  @post('/users/signup')
  @response(200, {
    description: 'User model instance',
    content: {'application/json': {schema: getModelSchemaRef(User)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(User, {
            title: 'NewUser',
            exclude: ['id'],
          }),
        },
      },
    })
    user: Omit<User, 'id'>,
  ): Promise<User> {

    const userExist = await this.userRepository.findOne({
      where: {email: user.email},
    });

    if (userExist) {
      throw new HttpErrors.Unauthorized('Email already existed!!');
    }

    const salt = await (bcrypt.genSalt(10));

    const hashedPassword = await (bcrypt.hash(user.password, salt));

    user.password = hashedPassword;

    return this.userRepository.create(user);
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
  async upload(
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

    await this.cacheService.deleteByPattern('search:books:*');

    const userId = currentUserProfile[securityId];
    return this.userRepository.books(userId).create(book);
  }
}
