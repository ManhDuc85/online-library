import {authenticate, TokenService} from '@loopback/authentication';
import {TokenServiceBindings} from '@loopback/authentication-jwt';
import {inject} from '@loopback/core';
import {
  repository
} from '@loopback/repository';
import {
  getModelSchemaRef,
  HttpErrors,
  post,
  requestBody,
  response
} from '@loopback/rest';
import {SecurityBindings, securityId, UserProfile} from '@loopback/security';
import * as bcrypt from 'bcryptjs';
import {Book, User} from '../models';
import {UserRepository} from '../repositories';
import {CacheService} from '../services/cache.service';
import * as jwt from 'jsonwebtoken';
import {JWT_SECRET} from '../config';

export class UserController {
  constructor(
    @repository(UserRepository)
    public userRepository: UserRepository,
    @inject('services.CacheService')
    private cacheService: CacheService,
    @inject(TokenServiceBindings.TOKEN_SERVICE)
    public jwtService: TokenService,
  ) { }

  @post('/users/refresh-token')
  async refreshToken(
    @requestBody() body: {refreshToken: string},
  ): Promise<{accessToken: string}> {
    try {
      const userProfile = await this.jwtService.verifyToken(body.refreshToken);

      const newAccessToken = jwt.sign(userProfile, JWT_SECRET, {expiresIn: '10s'});


      return {accessToken: newAccessToken};
    } catch (error) {
      throw new HttpErrors.Unauthorized('Invalid or expired refresh token');
    }
  }

  @post('/users/login')
  @response(200, {
    description: 'Access and Refresh Tokens',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            accessToken: {type: 'string'},
            refreshToken: {type: 'string'},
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
  ): Promise<{accessToken: string; refreshToken: string}> {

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

    const userProfile = {
      [securityId]: user.id,
      email: user.email,
    };

    const accessToken = jwt.sign(userProfile, JWT_SECRET, {expiresIn: '15m'});
    const refreshToken = jwt.sign(userProfile, JWT_SECRET, {expiresIn: '1d'});

    return {
      accessToken,
      refreshToken,
    };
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
