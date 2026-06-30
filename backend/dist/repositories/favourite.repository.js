"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FavouriteRepository = void 0;
const tslib_1 = require("tslib");
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const datasources_1 = require("../datasources");
const favourite_model_1 = require("../models/favourite.model");
let FavouriteRepository = class FavouriteRepository extends repository_1.DefaultCrudRepository {
    constructor(dataSource, bookRepositoryGetter) {
        super(favourite_model_1.Favourite, dataSource);
        this.bookRepositoryGetter = bookRepositoryGetter;
        this.book = this.createBelongsToAccessorFor('book', bookRepositoryGetter);
        this.registerInclusionResolver('book', this.book.inclusionResolver);
    }
};
exports.FavouriteRepository = FavouriteRepository;
exports.FavouriteRepository = FavouriteRepository = tslib_1.__decorate([
    tslib_1.__param(0, (0, core_1.inject)('datasources.mongodb')),
    tslib_1.__param(1, repository_1.repository.getter('BookRepository')),
    tslib_1.__metadata("design:paramtypes", [datasources_1.MongodbDataSource, Function])
], FavouriteRepository);
//# sourceMappingURL=favourite.repository.js.map