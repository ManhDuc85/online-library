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
  response,
} from '@loopback/rest';
import {
  User,
  Favourite,
} from '../models';
import {UserRepository} from '../repositories';
import {authenticate} from '@loopback/authentication';
import {SecurityBindings, UserProfile, securityId} from '@loopback/security';
import {inject} from '@loopback/core';

export class UserFavouriteController {
  constructor(
    @repository(UserRepository) protected userRepository: UserRepository,
  ) { }

  @authenticate('jwt')
  @get('/users/favourites', {
    responses: {
      '200': {
        description: 'Get user favourite book',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Favourite)},
          },
        },
      },
    },
  })
  async find(
    @inject(SecurityBindings.USER) currentUserProfile: UserProfile,
    @param.query.object('filter') filter?: Filter<Favourite>,
  ): Promise<Favourite[]> {
    const userId = currentUserProfile[securityId];
    return this.userRepository.favourites(userId).find(filter);
  }

  @authenticate('jwt')
  @post('/users/favourites')
  @response(200, {
    description: 'Toggle Favourite ',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            action: {type: 'string'},
            data: getModelSchemaRef(Favourite)
          }
        }
      }
    },
  })
  async toggle(
    @inject(SecurityBindings.USER) currentUserProfile: UserProfile,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Favourite, {
            title: 'ToggleFavourite',
            exclude: ['id', 'userId'],
          }),
        },
      },
    }) favourite: Omit<Favourite, 'id' | 'userId'>,
  ): Promise<{action: string; data?: Favourite}> {

    const userId = currentUserProfile[securityId];
    const bookId = favourite.bookId;

    const existingFav = await this.userRepository.favourites(userId).find({
      where: {bookId: bookId}
    });

    if (existingFav.length > 0) {
      await this.userRepository.favourites(userId).delete({bookId: bookId});
      return {action: 'removed'};
    } else {
      const newFav = await this.userRepository.favourites(userId).create(favourite);
      return {action: 'added', data: newFav};
    }
  }

}
