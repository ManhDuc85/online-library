import {Filter, repository} from '@loopback/repository';
import {get, getModelSchemaRef, param} from '@loopback/rest';
import {v2 as cloudinary} from 'cloudinary';
import {Book} from '../models';
import {BookRepository} from '../repositories';
import {cacheable} from '../decorators/cacheable.decorator';
import {monitorView} from '../decorators/monitorView.decorator';

export class BookController {
  constructor(
    @repository(BookRepository)
    private bookRepository: BookRepository,
  ) { }

  @monitorView()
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
    console.log('Find book id');
    return this.bookRepository.findById(id);
  }

  @cacheable(['q', 'page'], {
    ttl: 3600,
    prefix: 'search:books',
  })
  @get('/books/search')
  async searchBooks(
    @param.query.string('q') searchTerm: string,
    @param.query.number('page') page: number,
  ): Promise<Book[]> {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const limit = 8;
    const skipCount = (page - 1) * limit;
    const searchRegex = new RegExp(`.*${normalizedSearch}.*`, 'i');
    console.log(`Missed, query...${normalizedSearch}`);
    const queryCondition: Filter<Book> = {
      limit: limit,
      skip: skipCount,
      order: ['title ASC'],
    };
    if (normalizedSearch !== "default") {
      queryCondition.where = {
        or: [
          {title: {regexp: searchRegex}},
          {author: {regexp: searchRegex}}
        ]
      }
    }
    const booksFromDb = await this.bookRepository.find(queryCondition);

    return booksFromDb;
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

