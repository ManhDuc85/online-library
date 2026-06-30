"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryStat = void 0;
const tslib_1 = require("tslib");
const repository_1 = require("@loopback/repository");
let CategoryStat = class CategoryStat extends repository_1.Entity {
};
exports.CategoryStat = CategoryStat;
tslib_1.__decorate([
    (0, repository_1.property)({ type: 'string', id: true, generated: true }),
    tslib_1.__metadata("design:type", String)
], CategoryStat.prototype, "id", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    tslib_1.__metadata("design:type", String)
], CategoryStat.prototype, "category", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({ type: 'number', default: 0 }),
    tslib_1.__metadata("design:type", Number)
], CategoryStat.prototype, "viewCount", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({ type: 'date', required: true }),
    tslib_1.__metadata("design:type", Date)
], CategoryStat.prototype, "date", void 0);
exports.CategoryStat = CategoryStat = tslib_1.__decorate([
    (0, repository_1.model)({
        settings: {
            mongodb: { collection: 'statistic' }
        }
    })
], CategoryStat);
//# sourceMappingURL=categoryStat.model.js.map