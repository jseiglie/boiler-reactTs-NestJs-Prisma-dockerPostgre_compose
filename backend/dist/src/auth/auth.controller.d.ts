import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(req: any): Promise<{
        access_token: string;
        refresh_token: string;
        user: any;
    }>;
    logout(req: any, body: {
        refreshToken: string;
    }): Promise<void>;
    refreshTokens(req: any): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    getProfile(req: any): any;
    googleAuth(req: any): Promise<void>;
    googleAuthRedirect(req: any): Promise<{
        access_token: string;
        refresh_token: string;
        user: any;
    }>;
}
