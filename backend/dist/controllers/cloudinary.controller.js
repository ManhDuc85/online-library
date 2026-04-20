"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CloudinaryController = void 0;
const tslib_1 = require("tslib");
const rest_1 = require("@loopback/rest");
const cloudinary_1 = require("cloudinary");
const config_1 = require("../config");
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
}
exports.CloudinaryController = CloudinaryController;
tslib_1.__decorate([
    (0, rest_1.get)('/cloudinary/signature'),
    tslib_1.__metadata("design:type", Function),
    tslib_1.__metadata("design:paramtypes", []),
    tslib_1.__metadata("design:returntype", Object)
], CloudinaryController.prototype, "getSignature", null);
//# sourceMappingURL=cloudinary.controller.js.map