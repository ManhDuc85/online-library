"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
const tslib_1 = require("tslib");
const repository_1 = require("@loopback/repository");
const user_model_1 = require("./user.model");
let Book = class Book extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.Book = Book;
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        id: true,
        generated: true
    }),
    tslib_1.__metadata("design:type", String)
], Book.prototype, "id", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
    }),
    tslib_1.__metadata("design:type", String)
], Book.prototype, "title", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
    }),
    tslib_1.__metadata("design:type", String)
], Book.prototype, "author", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        jsonSchema: {
            enum: ['Sci-fi', 'Science', 'History', 'Literature'],
            errorMessage: 'Category must be one of: Sci-fi, Science, History, Literature',
        },
    }),
    tslib_1.__metadata("design:type", String)
], Book.prototype, "category", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
    }),
    tslib_1.__metadata("design:type", String)
], Book.prototype, "description", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
    }),
    tslib_1.__metadata("design:type", String)
], Book.prototype, "fileUrl", void 0);
tslib_1.__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
    }),
    tslib_1.__metadata("design:type", String)
], Book.prototype, "coverUrl", void 0);
tslib_1.__decorate([
    (0, repository_1.belongsTo)(() => user_model_1.User),
    tslib_1.__metadata("design:type", String)
], Book.prototype, "userId", void 0);
exports.Book = Book = tslib_1.__decorate([
    (0, repository_1.model)({
        settings: {
            mongodb: { collection: 'books' }
        }
    }),
    tslib_1.__metadata("design:paramtypes", [Object])
], Book);
//# sourceMappingURL=book.model.js.map