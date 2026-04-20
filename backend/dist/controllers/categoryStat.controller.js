"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryStatController = void 0;
const tslib_1 = require("tslib");
// src/controllers/category-stat.controller.ts
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const categoryStat_model_1 = require("../models/categoryStat.model");
const repositories_1 = require("../repositories");
let CategoryStatController = class CategoryStatController {
    constructor(categoryStatRepository) {
        this.categoryStatRepository = categoryStatRepository;
    }
    async getRecentStats() {
        const thirtyMinutesAgo = new Date();
        thirtyMinutesAgo.setMinutes(thirtyMinutesAgo.getMinutes() - 30);
        return this.categoryStatRepository.find({
            where: {
                date: { gte: thirtyMinutesAgo }, //gte operator to select documents where the value of the specified field is greater than or equal to a specified value.
            },
            order: ['date ASC'],
        });
    }
};
exports.CategoryStatController = CategoryStatController;
tslib_1.__decorate([
    (0, rest_1.get)('/category-stats/recent', {
        responses: {
            '200': {
                description: 'Array of CategoryStat for the last 30 minutes',
                content: {
                    'application/json': {
                        schema: {
                            type: 'array',
                            items: (0, rest_1.getModelSchemaRef)(categoryStat_model_1.CategoryStat),
                        },
                    },
                },
            },
        },
    }),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", []),
    tslib_1.__metadata("design:returntype", Promise)
], CategoryStatController.prototype, "getRecentStats", null);
exports.CategoryStatController = CategoryStatController = tslib_1.__decorate([
    tslib_1.__param(0, (0, repository_1.repository)(repositories_1.CategoryStatRepository)),
    tslib_1.__metadata("design:paramtypes", [repositories_1.CategoryStatRepository])
], CategoryStatController);
//# sourceMappingURL=categoryStat.controller.js.map