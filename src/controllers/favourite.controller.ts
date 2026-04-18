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
  Book,
} from '../models';
import {FavouriteRepository} from '../repositories';
import {authenticate} from '@loopback/authentication';
import {SecurityBindings, UserProfile, securityId} from '@loopback/security';
import {inject} from '@loopback/core';

export class FavouriteController {
  constructor(
    @repository(FavouriteRepository) protected favouriteRepository: FavouriteRepository,
  ) { }

  @authenticate('jwt')
  @get('/favourites', {
    responses: {
      '200': {
        description: 'Get user favourite book',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Favourite, {includeRelations: true})},
          },
        },
      },
    },
  })
  async find(
    @inject(SecurityBindings.USER) currentUserProfile: UserProfile,
  ): Promise<Favourite[]> {
    const userId = currentUserProfile[securityId];
    const filter: Filter<Favourite> = {
      where: {userId: userId},
      limit: 8,
      include: [{relation: 'book'}],
    }
    return this.favouriteRepository.find(filter);
  }

  @authenticate('jwt')
  @post('/favourites')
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
    const filter: Filter<Favourite> = {
      where: {
        and: [
          {bookId: bookId},
          {userId: userId}
        ]
      }
    }

    const existingFav = await this.favouriteRepository.findOne(filter);

    if (existingFav) {
      await this.favouriteRepository.deleteById(existingFav.id);
      return {action: 'removed'};
    } else {
      const newFav = await this.favouriteRepository.create({
        userId: userId,
        bookId: bookId
      });
      return {action: 'added', data: newFav};
    }
  }
}
