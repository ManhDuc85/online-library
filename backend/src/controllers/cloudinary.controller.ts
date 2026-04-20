import {get} from '@loopback/rest';
import {v2 as cloudinary} from 'cloudinary';
import {CLOUDINARY_KEY, CLOUDINARY_NAME, CLOUDINARY_SECRET} from '../config';

// In a real app, you would put these in a .env file!
cloudinary.config({
  cloud_name: CLOUDINARY_NAME,
  api_key: CLOUDINARY_KEY,
  api_secret: CLOUDINARY_SECRET
});

export class CloudinaryController {
  @get('/cloudinary/signature')
  getSignature(): object {

    const timestamp = Math.round(new Date().getTime() / 1000);

    const paramsToSign = {
      timestamp: timestamp,
      folder: 'library_books',
    };

    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      cloudinary.config().api_secret!
    );

    // 4. Return the signature and timestamp to the Next.js frontend
    return {
      timestamp,
      signature,
      cloudName: cloudinary.config().cloud_name,
      apiKey: cloudinary.config().api_key
    };
  }
}
