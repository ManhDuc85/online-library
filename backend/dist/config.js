"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CLOUDINARY_SECRET = exports.CLOUDINARY_KEY = exports.CLOUDINARY_NAME = exports.MONGO_SECRET = exports.JWT_SECRET = void 0;
const tslib_1 = require("tslib");
const dotenv = tslib_1.__importStar(require("dotenv"));
const path_1 = tslib_1.__importDefault(require("path"));
// With npm workspaces, cwd is often `backend/` while secrets live in repo root.
const rootEnvPath = path_1.default.resolve(__dirname, '../../.env');
dotenv.config({ path: rootEnvPath });
dotenv.config();
exports.JWT_SECRET = process.env.JWT_SECRET;
exports.MONGO_SECRET = process.env.MONGO_URL;
exports.CLOUDINARY_NAME = process.env.CLOUDINARY_NAME;
exports.CLOUDINARY_KEY = process.env.CLOUDINARY_KEY;
exports.CLOUDINARY_SECRET = process.env.CLOUDINARY_SECRET;
//# sourceMappingURL=config.js.map