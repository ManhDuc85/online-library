"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const tslib_1 = require("tslib");
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const datasources_1 = require("../datasources");
const user_model_1 = require("../models/user.model");
let UserRepository = class UserRepository extends repository_1.DefaultCrudRepository {
    constructor(dataSource, bookRepositoryGetter, favouriteRepositoryGetter) {
        super(user_model_1.User, dataSource);
        this.bookRepositoryGetter = bookRepositoryGetter;
        this.favouriteRepositoryGetter = favouriteRepositoryGetter;
        this.favourites = this.createHasManyRepositoryFactoryFor('favourites', favouriteRepositoryGetter);
        this.registerInclusionResolver('favourites', this.favourites.inclusionResolver);
        this.books = this.createHasManyRepositoryFactoryFor('books', bookRepositoryGetter);
        this.registerInclusionResolver('books', this.books.inclusionResolver);
    }
};
exports.UserRepository = UserRepository;
exports.UserRepository = UserRepository = tslib_1.__decorate([
    tslib_1.__param(0, (0, core_1.inject)('datasources.mongodb')),
    tslib_1.__param(1, repository_1.repository.getter('BookRepository')),
    tslib_1.__param(2, repository_1.repository.getter('FavouriteRepository')),
    tslib_1.__metadata("design:paramtypes", [datasources_1.MongodbDataSource, Function, Function])
], UserRepository);
//# sourceMappingURL=user.repository.js.map