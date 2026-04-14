import {inject} from '@loopback/core';
import {repository} from '@loopback/repository';
import {get, getModelSchemaRef, param} from '@loopback/rest';
import {v2 as cloudinary} from 'cloudinary';
import {Book} from '../models';
import {BookRepository} from '../repositories';
import {CacheService} from '../services/cache.service';

export class BookController {
  constructor(
    @repository(BookRepository)
    private bookRepository: BookRepository,
    @inject('services.CacheService')
    private cacheService: CacheService,
  ) { }

  @get('/books/{id}', {
    responses: {
      '200': {
        description: 'Get a specific book by its ID',
        content: {
          'application/json': {
            schema: getModelSchemaRef(Book, {includeRelations: true}),
          },
        },
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
  ): Promise<Book> {
    return this.bookRepository.findById(id);
  }

  @get('/books/search')
  async searchBooks(
    @param.query.string('q') searchTerm: string,
    @param.query.number('page') page: number,
  ): Promise<Book[]> {

    const normalizedSearch = searchTerm.trim().toLowerCase();

    const cacheKey = normalizedSearch !== "" ? `search:books:${normalizedSearch}:${page}` : `search:books:default:${page}`;

    try {
      const cachedData = await this.cacheService.get<Book[]>(cacheKey);

      if (cachedData) {
        console.log(`CACHE HIT for "${normalizedSearch}", page; "${page}"`);
        return cachedData;
      }

      console.log(`CACHE MISS for "${normalizedSearch}", page; "${page}". Querying MongoDB...`);

      const limit = 8;
      const skipCount = (page - 1) * limit;

      if (normalizedSearch !== "") {
        const searchRegex = new RegExp(`.*${normalizedSearch}.*`, 'i');

        const booksFromDb = await this.bookRepository.find({
          where: {
            or: [
              {title: {regexp: searchRegex}},
              {author: {regexp: searchRegex}}
            ]
          },
          limit: limit,
          skip: skipCount,
          order: ['title ASC'],
        });

        await this.cacheService.set(cacheKey, booksFromDb, 3600); // data exists for 1 hour

        return booksFromDb;
      } else {
        const booksFromDb = await this.bookRepository.find({
          limit: limit,
          skip: skipCount,
          order: ['title ASC'],
        });
        await this.cacheService.set(cacheKey, booksFromDb, 3600); // data exists for 1 hour

        return booksFromDb;
      }
    } catch (err) {
      console.error("Redis Error:", err);

      const limit = 8;
      const skipCount = (page - 1) * limit;

      if (normalizedSearch !== "") {
        const searchRegex = new RegExp(`.*${normalizedSearch}.*`, 'i');

        return this.bookRepository.find({
          where: {
            or: [
              {title: {regexp: searchRegex}},
              {author: {regexp: searchRegex}}
            ]
          },
          limit: limit,
          skip: skipCount,
          order: ['title ASC'],
        });
      } else {
        return this.bookRepository.find({
          limit: limit,
          skip: skipCount,
          order: ['title ASC'],
        });
      }
    }
  }


  @get('/books/{id}/download')
  async getDownloadUrl(
    @param.path.string('id') id: string,
  ): Promise<{url: string}> {
    const book = await this.bookRepository.findById(id);

    if (!book.fileUrl) {
      throw new Error('No file found for this book');
    }

    const urlParts = book.fileUrl.split('/');
    const fileName = urlParts[urlParts.length - 1]; // "xyz.pdf"

    const publicId = `library_books/${fileName}`;

    const signedUrl = cloudinary.utils.private_download_url(
      publicId,
      'pdf',
      {
        resource_type: 'raw',
        type: 'upload',
        expires_at: Math.floor(Date.now() / 1000) + (60 * 10), // 10 minutes from now
        attachment: true
      }
    );

    return {url: signedUrl};
  }

}

