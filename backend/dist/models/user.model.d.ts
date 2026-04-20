import { Entity } from '@loopback/repository';
import { Book } from './book.model';
import { Favourite } from './favourite.model';
export declare class User extends Entity {
    id?: string;
    email: string;
    password: string;
    books: Book[];
    favourites: Favourite[];
    constructor(data?: Partial<User>);
}
export interface UserRelations {
}
export type UserWithRelations = User & UserRelations;
