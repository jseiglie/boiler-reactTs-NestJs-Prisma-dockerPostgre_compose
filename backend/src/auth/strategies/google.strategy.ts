import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { Injectable } from '@nestjs/common';
import { AuthService } from '../auth.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(private authService: AuthService) {
        super({
            clientID: process.env.GOOGLE_CLIENT_ID || 'client-id',
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'client-secret',
            callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:3000/auth/google/callback',
            scope: ['email', 'profile'],
        });
    }

    async validate(
        accessToken: string,
        refreshToken: string,
        profile: any,
        done: VerifyCallback,
    ): Promise<any> {
        const { name, emails, photos } = profile;
        const user = {
            email: emails[0].value,
            firstName: name.givenName,
            lastName: name.familyName,
            picture: photos[0].value,
            accessToken,
            providerId: profile.id,
        };
        
        // We will handle user creation/validation in AuthService via a dedicated method
        // But Strategy usually returns the user object.
        // Let's validate here or just pass profile to controller? 
        // Best practice: Validate here (call service).
        
        // Wait, validate method returns user to Request object.
        // I'll return the profile info formatted, and let Controller/Service handle DB logic 
        // effectively reusing the Service logic.
        // Actually, typical flow is AuthService.validateGoogleUser(user) called HERE.
        
        // I'll implement validateGoogleUser in AuthService next.
        // For now, assume it returns the user entity.
        const dbUser = await this.authService.validateGoogleUser({
            email: user.email,
            name: `${user.firstName} ${user.lastName}`,
            providerId: user.providerId,
            picture: user.picture
        });

        // The user object returned here is "req.user"
        done(null, dbUser);
    }
}
