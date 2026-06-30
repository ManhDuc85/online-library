import { TokenService } from '@loopback/authentication';
import { UserProfile } from '@loopback/security';
import { Book, User } from '../models';
import { UserRepository } from '../repositories';
import { CacheService } from '../services/cache.service';
export declare class UserController {
    userRepository: UserRepository;
    private cacheService;
    jwtService: TokenService;
    constructor(userRepository: UserRepository, cacheService: CacheService, jwtService: TokenService);
    refreshToken(body: {
        refreshToken: string;
    }): Promise<{
        accessToken: string;
    }>;
    login(credentials: {
        email: string;
        password: string;
    }): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    create(user: Omit<User, 'id'>): Promise<User>;
    upload(currentUserProfile: UserProfile, book: Omit<Book, 'id'>): Promise<Book>;
}
