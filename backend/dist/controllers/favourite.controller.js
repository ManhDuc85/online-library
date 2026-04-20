"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FavouriteController = void 0;
const tslib_1 = require("tslib");
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
const authentication_1 = require("@loopback/authentication");
const security_1 = require("@loopback/security");
const core_1 = require("@loopback/core");
let FavouriteController = class FavouriteController {
    constructor(favouriteRepository) {
        this.favouriteRepository = favouriteRepository;
    }
    async find(currentUserProfile) {
        const userId = currentUserProfile[security_1.securityId];
        const filter = {
            where: { userId: userId },
            limit: 8,
            include: [{ relation: 'book' }],
        };
        return this.favouriteRepository.find(filter);
    }
    async toggle(currentUserProfile, favourite) {
        const userId = currentUserProfile[security_1.securityId];
        const bookId = favourite.bookId;
        const filter = {
            where: {
                and: [
                    { bookId: bookId },
                    { userId: userId }
                ]
            }
        };
        const existingFav = await this.favouriteRepository.findOne(filter);
        if (existingFav) {
            await this.favouriteRepository.deleteById(existingFav.id);
            return { action: 'removed' };
        }
        else {
            const newFav = await this.favouriteRepository.create({
                userId: userId,
                bookId: bookId
            });
            return { action: 'added', data: newFav };
        }
    }
};
exports.FavouriteController = FavouriteController;
tslib_1.__decorate([
    (0, authentication_1.authenticate)('jwt'),
    (0, rest_1.get)('/favourites', {
        responses: {
            '200': {
                description: 'Get user favourite book',
                content: {
                    'application/json': {
                        schema: { type: 'array', items: (0, rest_1.getModelSchemaRef)(models_1.Favourite, { includeRelations: true }) },
                    },
                },
            },
        },
    }),
    tslib_1.__param(0, (0, core_1.inject)(security_1.SecurityBindings.USER)),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object]),
    tslib_1.__metadata("design:returntype", Promise)
], FavouriteController.prototype, "find", null);
tslib_1.__decorate([
    (0, authentication_1.authenticate)('jwt'),
    (0, rest_1.post)('/favourites'),
    (0, rest_1.response)(200, {
        description: 'Toggle Favourite ',
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    properties: {
                        action: { type: 'string' },
                        data: (0, rest_1.getModelSchemaRef)(models_1.Favourite)
                    }
                }
            }
        },
    }),
    tslib_1.__param(0, (0, core_1.inject)(security_1.SecurityBindings.USER)),
    tslib_1.__param(1, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: (0, rest_1.getModelSchemaRef)(models_1.Favourite, {
                    title: 'ToggleFavourite',
                    exclude: ['id', 'userId'],
                }),
            },
        },
    })),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object, Object]),
    tslib_1.__metadata("design:returntype", Promise)
], FavouriteController.prototype, "toggle", null);
exports.FavouriteController = FavouriteController = tslib_1.__decorate([
    tslib_1.__param(0, (0, repository_1.repository)(repositories_1.FavouriteRepository)),
    tslib_1.__metadata("design:paramtypes", [repositories_1.FavouriteRepository])
], FavouriteController);
//# sourceMappingURL=favourite.controller.js.map