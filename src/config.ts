import * as dotenv from 'dotenv';
dotenv.config();

export const JWT_SECRET = process.env.JWT_SECRET as string;
export const MONGO_SECRET = process.env.MONGO_URL as string;
export const CLOUDINARY_NAME = process.env.CLOUDINARY_NAME as string;
export const CLOUDINARY_KEY = process.env.CLOUDINARY_KEY as string;
export const CLOUDINARY_SECRET = process.env.CLOUDINARY_SECRET as string;
