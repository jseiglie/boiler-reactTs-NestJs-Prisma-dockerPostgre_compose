import { User } from '@prisma/client';
export declare class UserEntity implements User {
    id: number;
    email: string;
    name: string | null;
    provider: string | null;
    providerId: string | null;
    password: string | null;
    constructor(partial: Partial<UserEntity>);
}
