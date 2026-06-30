"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const tslib_1 = require("tslib");
const authentication_1 = require("@loopback/authentication");
const authentication_jwt_1 = require("@loopback/authentication-jwt");
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const security_1 = require("@loopback/security");
const bcrypt = tslib_1.__importStar(require("bcryptjs"));
const models_1 = require("../models");
const repositories_1 = require("../repositories");
const cache_service_1 = require("../services/cache.service");
const jwt = tslib_1.__importStar(require("jsonwebtoken"));
const config_1 = require("../config");
let UserController = class UserController {
    constructor(userRepository, cacheService, jwtService) {
        this.userRepository = userRepository;
        this.cacheService = cacheService;
        this.jwtService = jwtService;
    }
    async refreshToken(body) {
        try {
            const userProfile = await this.jwtService.verifyToken(body.refreshToken);
            const newAccessToken = jwt.sign(userProfile, config_1.JWT_SECRET, { expiresIn: '10s' });
            return { accessToken: newAccessToken };
        }
        catch (error) {
            throw new rest_1.HttpErrors.Unauthorized('Invalid or expired refresh token');
        }
    }
    async login(credentials) {
        const user = await this.userRepository.findOne({
            where: { email: credentials.email },
        });
        if (!user) {
            throw new rest_1.HttpErrors.Unauthorized('Invalid email or password');
        }
        const passwordMatched = await bcrypt.compare(credentials.password, user.password);
        if (!passwordMatched) {
            throw new rest_1.HttpErrors.Unauthorized('Invalid email or password');
        }
        const userProfile = {
            [security_1.securityId]: user.id,
            email: user.email,
        };
        const accessToken = jwt.sign(userProfile, config_1.JWT_SECRET, { expiresIn: '15m' });
        const refreshToken = jwt.sign(userProfile, config_1.JWT_SECRET, { expiresIn: '1d' });
        return {
            accessToken,
            refreshToken,
        };
    }
    async create(user) {
        const userExist = await this.userRepository.findOne({
            where: { email: user.email },
        });
        if (userExist) {
            throw new rest_1.HttpErrors.Unauthorized('Email already existed!!');
        }
        const salt = await (bcrypt.genSalt(10));
        const hashedPassword = await (bcrypt.hash(user.password, salt));
        user.password = hashedPassword;
        return this.userRepository.create(user);
    }
    async upload(currentUserProfile, book) {
        await this.cacheService.deleteByPattern('search:books:*');
        const userId = currentUserProfile[security_1.securityId];
        return this.userRepository.books(userId).create(book);
    }
};
exports.UserController = UserController;
tslib_1.__decorate([
    (0, rest_1.post)('/users/refresh-token'),
    tslib_1.__param(0, (0, rest_1.requestBody)()),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object]),
    tslib_1.__metadata("design:returntype", Promise)
], UserController.prototype, "refreshToken", null);
tslib_1.__decorate([
    (0, rest_1.post)('/users/login'),
    (0, rest_1.response)(200, {
        description: 'Access and Refresh Tokens',
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    properties: {
                        accessToken: { type: 'string' },
                        refreshToken: { type: 'string' },
                    },
                },
            },
        },
    }),
    tslib_1.__param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: { type: 'string' },
                        password: { type: 'string' },
                    },
                },
            },
        },
    })),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object]),
    tslib_1.__metadata("design:returntype", Promise)
], UserController.prototype, "login", null);
tslib_1.__decorate([
    (0, rest_1.post)('/users/signup'),
    (0, rest_1.response)(200, {
        description: 'User model instance',
        content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.User) } },
    }),
    tslib_1.__param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: (0, rest_1.getModelSchemaRef)(models_1.User, {
                    title: 'NewUser',
                    exclude: ['id'],
                }),
            },
        },
    })),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object]),
    tslib_1.__metadata("design:returntype", Promise)
], UserController.prototype, "create", null);
tslib_1.__decorate([
    (0, authentication_1.authenticate)('jwt'),
    (0, rest_1.post)('/users/upload', {
        responses: {
            '200': {
                description: 'User upload book',
                content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.Book) } },
            },
        },
    }),
    tslib_1.__param(0, (0, core_1.inject)(security_1.SecurityBindings.USER)),
    tslib_1.__param(1, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: (0, rest_1.getModelSchemaRef)(models_1.Book, {
                    title: 'NewBookInUser',
                    exclude: ['id', 'userId'],
                }),
            },
        },
    })),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [Object, Object]),
    tslib_1.__metadata("design:returntype", Promise)
], UserController.prototype, "upload", null);
exports.UserController = UserController = tslib_1.__decorate([
    tslib_1.__param(0, (0, repository_1.repository)(repositories_1.UserRepository)),
    tslib_1.__param(1, (0, core_1.inject)('services.CacheService')),
    tslib_1.__param(2, (0, core_1.inject)(authentication_jwt_1.TokenServiceBindings.TOKEN_SERVICE)),
    tslib_1.__metadata("design:paramtypes", [repositories_1.UserRepository,
        cache_service_1.CacheService, Object])
], UserController);
//# sourceMappingURL=user.controller.js.map