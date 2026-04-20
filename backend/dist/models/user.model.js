"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const tslib_1 = require("tslib");
const repository_1 = require("@loopback/repository");
const book_model_1 = require("./book.model");
const favourite_model_1 = require("./favourite.model");
let User = class User extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.User = User;
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        id: true,
        generated: true,
    }),
    tslib_1.__metadata("design:type", String)
], User.prototype, "id", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        index: { unique: true },
    }),
    tslib_1.__metadata("design:type", String)
], User.prototype, "email", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
    }),
    tslib_1.__metadata("design:type", String)
], User.prototype, "password", void 0);
tslib_1.__decorate([
    (0, repository_1.hasMany)(() => book_model_1.Book),
    tslib_1.__metadata("design:type", Array)
], User.prototype, "books", void 0);
tslib_1.__decorate([
    (0, repository_1.hasMany)(() => favourite_model_1.Favourite),
    tslib_1.__metadata("design:type", Array)
], User.prototype, "favourites", void 0);
exports.User = User = tslib_1.__decorate([
    (0, repository_1.model)({
        settings: {
            mongodb: { collection: 'users' }
        }
    }),
    tslib_1.__metadata("design:paramtypes", [Object])
], User);
//# sourceMappingURL=user.model.js.map