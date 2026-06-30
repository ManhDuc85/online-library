"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryStatRepository = void 0;
const tslib_1 = require("tslib");
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const datasources_1 = require("../datasources");
const categoryStat_model_1 = require("../models/categoryStat.model");
let CategoryStatRepository = class CategoryStatRepository extends repository_1.DefaultCrudRepository {
    constructor(dataSource) {
        super(categoryStat_model_1.CategoryStat, dataSource);
    }
};
exports.CategoryStatRepository = CategoryStatRepository;
exports.CategoryStatRepository = CategoryStatRepository = tslib_1.__decorate([
    tslib_1.__param(0, (0, core_1.inject)('datasources.mongodb')),
    tslib_1.__metadata("design:paramtypes", [datasources_1.MongodbDataSource])
], CategoryStatRepository);
//# sourceMappingURL=categoryStat.repository.js.map