import { Entity } from '@loopback/repository';
export declare class Book extends Entity {
    id?: string;
    title: string;
    author: string;
    category: string;
    description?: string;
    fileUrl?: string;
    coverUrl?: string;
    userId: string;
    constructor(data: Partial<Book>);
}
export interface BookRelations {
}
export type BookWithRelations = Book & BookRelations;
