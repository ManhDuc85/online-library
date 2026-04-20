import { Favourite } from '../models';
import { FavouriteRepository } from '../repositories';
import { UserProfile } from '@loopback/security';
export declare class FavouriteController {
    protected favouriteRepository: FavouriteRepository;
    constructor(favouriteRepository: FavouriteRepository);
    find(currentUserProfile: UserProfile): Promise<Favourite[]>;
    toggle(currentUserProfile: UserProfile, favourite: Omit<Favourite, 'id' | 'userId'>): Promise<{
        action: string;
        data?: Favourite;
    }>;
}
