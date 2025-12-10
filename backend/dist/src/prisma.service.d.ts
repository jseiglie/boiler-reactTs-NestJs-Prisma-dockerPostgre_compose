import { OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
export declare class PrismaService extends PrismaClient implements OnModuleInit {
    private readonly config;
    constructor(config: ConfigService);
    onModuleInit(): Promise<void>;
}
