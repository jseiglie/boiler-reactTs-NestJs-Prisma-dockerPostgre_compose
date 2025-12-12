import { Injectable, ForbiddenException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
        private prisma: PrismaService,
    ) { }

    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.usersService.findOneByEmail(email);
        // If user has no password (social login only), bcrypt might error or fail.
        // If pass is provided but user.password is null, it should fail.
        if (user && user.password && await bcrypt.compare(pass, user.password)) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

    async validateGoogleUser(details: { email: string; name: string; providerId: string; picture?: string }) {
        const user = await this.usersService.findOneByEmail(details.email);
        if (user) {
            // Link account automatically if not linked
            if (!user.providerId) {
                await this.prisma.user.update({
                    where: { id: user.id },
                    data: { provider: 'google', providerId: details.providerId }
                });
            }
            return user;
        }

        // Create new user
        const newUser = await this.prisma.user.create({
            data: {
                email: details.email,
                name: details.name,
                provider: 'google',
                providerId: details.providerId,
                // password is null
            }
        });
        return newUser;
    }

    async login(user: any) {
        // If user came from GoogleStrategy, it's the User entity.
        const tokens = await this.getTokens(user.id, user.email);
        return {
            user,
            ...tokens,
        };
    }

    async logout(userId: number, refreshToken: string) {
        try {
            const payload = await this.jwtService.verifyAsync(refreshToken, { secret: process.env.JWT_REFRESH_SECRET || 'refreshSecretKey' });
            await this.prisma.refreshToken.delete({ where: { id: payload.tokenId } }).catch(() => null);
        } catch (e) {
            console.log(e);
        }
    }

    async refreshTokens(userId: number, refreshToken: string) {
        try {
            const payload = await this.jwtService.verifyAsync(refreshToken, { secret: process.env.JWT_REFRESH_SECRET || 'refreshSecretKey' });
            if (payload.sub !== userId) throw new ForbiddenException('Access Denied');

            const tokenDoc = await this.prisma.refreshToken.findUnique({ where: { id: payload.tokenId } });
            if (!tokenDoc) throw new ForbiddenException('Access Denied');

            const isMatch = await bcrypt.compare(refreshToken, tokenDoc.token);
            if (!isMatch) throw new ForbiddenException('Access Denied');

            await this.prisma.refreshToken.delete({ where: { id: payload.tokenId } });

            const tokens = await this.getTokens(userId, payload.email);
            return tokens;
        } catch (e) {
            throw new ForbiddenException('Access Denied');
        }
    }

    async getTokens(userId: number, email: string) {
        // 1. Create DB placeholder to get ID
        const tokenDoc = await this.prisma.refreshToken.create({
            data: {
                userId,
                token: 'pending', // temporary
                expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
            }
        });

        // 2. Sign tokens
        const [at, rt] = await Promise.all([
            this.jwtService.signAsync(
                { sub: userId, email },
                { secret: process.env.JWT_SECRET || 'secretKey', expiresIn: '15m' },
            ),
            this.jwtService.signAsync(
                { sub: userId, email, tokenId: tokenDoc.id },
                { secret: process.env.JWT_REFRESH_SECRET || 'refreshSecretKey', expiresIn: '7d' },
            ),
        ]);

        // 3. Update DB with hashed RT
        const salt = await bcrypt.genSalt();
        const hashedRt = await bcrypt.hash(rt, salt);
        await this.prisma.refreshToken.update({
            where: { id: tokenDoc.id },
            data: { token: hashedRt }
        });

        return {
            access_token: at,
            refresh_token: rt,
        };
    }
}
