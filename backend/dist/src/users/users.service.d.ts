import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma.service';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createUserDto: CreateUserDto): Promise<{
        email: string;
        password: string | null;
        name: string | null;
        provider: string | null;
        providerId: string | null;
        id: number;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<{
        email: string;
        password: string | null;
        name: string | null;
        provider: string | null;
        providerId: string | null;
        id: number;
    }[]>;
    findOne(id: number): import("@prisma/client").Prisma.Prisma__UserClient<{
        email: string;
        password: string | null;
        name: string | null;
        provider: string | null;
        providerId: string | null;
        id: number;
    } | null, null, import(".prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    findOneByEmail(email: string): import("@prisma/client").Prisma.Prisma__UserClient<{
        email: string;
        password: string | null;
        name: string | null;
        provider: string | null;
        providerId: string | null;
        id: number;
    } | null, null, import(".prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<{
        email: string;
        password: string | null;
        name: string | null;
        provider: string | null;
        providerId: string | null;
        id: number;
    }>;
    remove(id: number): import("@prisma/client").Prisma.Prisma__UserClient<{
        email: string;
        password: string | null;
        name: string | null;
        provider: string | null;
        providerId: string | null;
        id: number;
    }, never, import(".prisma/client/runtime/client").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
