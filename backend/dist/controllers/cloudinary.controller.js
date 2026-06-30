"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloudinaryController = void 0;
const tslib_1 = require("tslib");
const rest_1 = require("@loopback/rest");
const cloudinary_1 = require("cloudinary");
const config_1 = require("../config");
const authentication_1 = require("@loopback/authentication");
cloudinary_1.v2.config({
    cloud_name: config_1.CLOUDINARY_NAME,
    api_key: config_1.CLOUDINARY_KEY,
    api_secret: config_1.CLOUDINARY_SECRET
});
class CloudinaryController {
    getSignature() {
        const timestamp = Math.round(new Date().getTime() / 1000);
        const paramsToSign = {
            timestamp: timestamp,
            folder: 'library_books',
        };
        const signature = cloudinary_1.v2.utils.api_sign_request(paramsToSign, cloudinary_1.v2.config().api_secret);
        return {
            timestamp,
            signature,
            cloudName: cloudinary_1.v2.config().cloud_name,
            apiKey: cloudinary_1.v2.config().api_key
        };
    }
    getReadUrl(fileUrl) {
        if (!fileUrl) {
            throw new rest_1.HttpErrors.BadRequest('fileUrl query parameter is required');
        }
        try {
            const urlParts = fileUrl.split('/upload/');
            if (urlParts.length !== 2)
                throw new Error('Invalid Cloudinary URL format');
            const pathPart = urlParts[1];
            const versionMatch = pathPart.match(/^v(\d+)\//);
            const version = versionMatch ? versionMatch[1] : undefined;
            const publicIdWithExtension = pathPart.replace(/^v\d+\//, '');
            const signedUrl = cloudinary_1.v2.utils.url(publicIdWithExtension, {
                secure: true,
                sign_url: true,
                resource_type: 'image',
                version: version,
                analytics: false
            });
            return { url: signedUrl };
        }
        catch (error) {
            console.error(error);
            throw new rest_1.HttpErrors.InternalServerError('Failed to sign Cloudinary URL');
        }
    }
}
exports.CloudinaryController = CloudinaryController;
tslib_1.__decorate([
    (0, authentication_1.authenticate)('jwt'),
    (0, rest_1.get)('/cloudinary/signature'),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", []),
    tslib_1.__metadata("design:returntype", Object)
], CloudinaryController.prototype, "getSignature", null);
tslib_1.__decorate([
    (0, rest_1.get)('/cloudinary/read-url'),
    tslib_1.__param(0, rest_1.param.query.string('fileUrl')),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", [String]),
    tslib_1.__metadata("design:returntype", Object)
], CloudinaryController.prototype, "getReadUrl", null);
//# sourceMappingURL=cloudinary.controller.js.map