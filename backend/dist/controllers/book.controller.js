"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookController = void 0;
const tslib_1 = require("tslib");
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const cloudinary_1 = require("cloudinary");
const cacheable_decorator_1 = require("../decorators/cacheable.decorator");
const monitorView_decorator_1 = require("../decorators/monitorView.decorator");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
let BookController = class BookController {
    constructor(bookRepository) {
        this.bookRepository = bookRepository;
    }
    async findById(id) {
        console.log('Find book id');
        return this.bookRepository.findById(id);
    }
    async searchBooks(searchTerm, page) {
        const normalizedSearch = searchTerm.trim().toLowerCase();
        const limit = 8;
        const skipCount = (page - 1) * limit;
        const searchRegex = new RegExp(`.*${normalizedSearch}.*`, 'i');
        console.log(`Missed, query...${normalizedSearch}`);
        const queryCondition = {
            limit: limit,
            skip: skipCount,
            order: ['title ASC'],
        };
        if (normalizedSearch !== "default") {
            queryCondition.where = {
                or: [
                    { title: { regexp: searchRegex } },
                    { author: { regexp: searchRegex } }
                ]
            };
        }
        const booksFromDb = await this.bookRepository.find(queryCondition);
        return booksFromDb;
    }
    async getDownloadUrl(id) {
        const book = await this.bookRepository.findById(id);
        if (!book.fileUrl) {
            throw new Error('No file found for this book');
        }
        const urlParts = book.fileUrl.split('/');
        const fileName = urlParts[urlParts.length - 1].split('.')[0]; // "xyz split pdf"
        const publicId = `library_books/${fileName}`;
        const signedUrl = cloudinary_1.v2.utils.private_download_url(publicId, 'pdf', {
            resource_type: 'image',
            type: 'upload',
            expires_at: Math.floor(Date.now() / 1000) + (60 * 10),
            attachment: true
        });
        return { url: signedUrl };
    }
};
exports.BookController = BookController;
tslib_1.__decorate([
    (0, monitorView_decorator_1.monitorView)(),
    (0, rest_1.get)('/books/{id}', {
        responses: {
            '200': {
                description: 'Get a specific book by its ID',
                content: {
                    'application/json': {
                        schema: (0, rest_1.getModelSchemaRef)(models_1.Book, { includeRelations: true }),
                    },
                },
            },
        },
    }),
    tslib_1.__param(0, rest_1.param.path.string('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", Promise)
], BookController.prototype, "findById", null);
tslib_1.__decorate([
    (0, cacheable_decorator_1.cacheable)(['q', 'page'], {
        ttl: 3600,
        prefix: 'search:books',
    }),
    (0, rest_1.get)('/books/search'),
    tslib_1.__param(0, rest_1.param.query.string('q')),
    tslib_1.__param(1, rest_1.param.query.number('page')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String, Number]),
    tslib_1.__metadata("design:returntype", Promise)
], BookController.prototype, "searchBooks", null);
tslib_1.__decorate([
    (0, rest_1.get)('/books/{id}/download'),
    tslib_1.__param(0, rest_1.param.path.string('id')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", Promise)
], BookController.prototype, "getDownloadUrl", null);
exports.BookController = BookController = tslib_1.__decorate([
    tslib_1.__param(0, (0, repository_1.repository)(repositories_1.BookRepository)),
    tslib_1.__metadata("design:paramtypes", [repositories_1.BookRepository])
], BookController);
//# sourceMappingURL=book.controller.js.map