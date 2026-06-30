import {get, HttpErrors, param} from '@loopback/rest';
import {v2 as cloudinary} from 'cloudinary';
import {CLOUDINARY_KEY, CLOUDINARY_NAME, CLOUDINARY_SECRET} from '../config';
import {authenticate} from '@loopback/authentication';

cloudinary.config({
  cloud_name: CLOUDINARY_NAME,
  api_key: CLOUDINARY_KEY,
  api_secret: CLOUDINARY_SECRET
});

export class CloudinaryController {
  @authenticate('jwt')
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

    return {
      timestamp,
      signature,
      cloudName: cloudinary.config().cloud_name,
      apiKey: cloudinary.config().api_key
    };
  }

  @get('/cloudinary/read-url')
  getReadUrl(@param.query.string('fileUrl') fileUrl: string): object {
    if (!fileUrl) {
      throw new HttpErrors.BadRequest('fileUrl query parameter is required');
    }

    try {
      const urlParts = fileUrl.split('/upload/');
      if (urlParts.length !== 2) throw new Error('Invalid Cloudinary URL format');

      const pathPart = urlParts[1];

      const versionMatch = pathPart.match(/^v(\d+)\//);
      const version = versionMatch ? versionMatch[1] : undefined;

      const publicIdWithExtension = pathPart.replace(/^v\d+\//, '');

      const signedUrl = cloudinary.utils.url(publicIdWithExtension, {
        secure: true,
        sign_url: true,
        resource_type: 'image',
        version: version,
        analytics: false
      });

      return {url: signedUrl};

    } catch (error) {
      console.error(error);
      throw new HttpErrors.InternalServerError('Failed to sign Cloudinary URL');
    }
  }
}
