"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloudinaryController = void 0;
const tslib_1 = require("tslib");
const rest_1 = require("@loopback/rest");
const cloudinary_1 = require("cloudinary");
const config_1 = require("../config");
const authentication_1 = require("@loopback/authentication");
// In a real app, you would put these in a .env file!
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
        // 4. Return the signature and timestamp to the Next.js frontend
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
            // 1. Split the URL
            const urlParts = fileUrl.split('/upload/');
            if (urlParts.length !== 2)
                throw new Error('Invalid Cloudinary URL format');
            const pathPart = urlParts[1]; // e.g., "v1782271371/library_books/ny06...xqr.pdf"
            // 2. Extract the exact version number and the public ID
            const versionMatch = pathPart.match(/^v(\d+)\//);
            const version = versionMatch ? versionMatch[1] : undefined;
            // Remove the version tag from the string to get the pure public ID + extension
            const publicIdWithExtension = pathPart.replace(/^v\d+\//, '');
            // 3. Generate the Signed Delivery URL
            const signedUrl = cloudinary_1.v2.utils.url(publicIdWithExtension, {
                secure: true,
                sign_url: true,
                resource_type: 'image',
                version: version,
                analytics: false // FIX 2: Disable the SDK tracking param that breaks signatures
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