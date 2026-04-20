"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Favourite = void 0;
const tslib_1 = require("tslib");
const repository_1 = require("@loopback/repository");
const user_model_1 = require("./user.model");
const book_model_1 = require("./book.model");
let Favourite = class Favourite extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.Favourite = Favourite;
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        id: true,
        generated: true,
    }),
    tslib_1.__metadata("design:type", String)
], Favourite.prototype, "id", void 0);
tslib_1.__decorate([
    (0, repository_1.belongsTo)(() => user_model_1.User),
    tslib_1.__metadata("design:type", String)
], Favourite.prototype, "userId", void 0);
tslib_1.__decorate([
    (0, repository_1.belongsTo)(() => book_model_1.Book),
    tslib_1.__metadata("design:type", String)
], Favourite.prototype, "bookId", void 0);
exports.Favourite = Favourite = tslib_1.__decorate([
    (0, repository_1.model)({
        settings: {
            mongodb: { collection: 'favourite' },
            indexes: {
                uniqueUserBook: {
                    keys: { userId: 1, bookId: 1 },
                    options: { unique: true },
                },
            }
        }
    }),
    tslib_1.__metadata("design:paramtypes", [Object])
], Favourite);
//# sourceMappingURL=favourite.model.js.map