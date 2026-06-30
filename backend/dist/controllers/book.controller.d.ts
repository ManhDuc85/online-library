import { Book } from '../models';
import { BookRepository } from '../repositories';
export declare class BookController {
    private bookRepository;
    constructor(bookRepository: BookRepository);
    findById(id: string): Promise<Book>;
    searchBooks(searchTerm: string, page: number): Promise<Book[]>;
    getDownloadUrl(id: string): Promise<{
        url: string;
    }>;
}
