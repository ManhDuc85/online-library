import { Entity } from '@loopback/repository';
export declare class Favourite extends Entity {
    id?: string;
    userId: string;
    bookId: string;
    constructor(data?: Partial<Favourite>);
}
export interface FavouriteRelations {
}
export type FavouriteWithRelations = Favourite & FavouriteRelations;
