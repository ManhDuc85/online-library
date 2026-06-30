import { Entity } from '@loopback/repository';
export declare class CategoryStat extends Entity {
    id?: string;
    category: string;
    viewCount: number;
    date: Date;
}
export interface CategoryStatRelations {
}
export type CategoryStatWithRelations = CategoryStat & CategoryStatRelations;
