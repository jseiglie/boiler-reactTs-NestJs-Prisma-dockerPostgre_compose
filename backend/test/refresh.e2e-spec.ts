import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Refresh Token (e2e)', () => {
    let app: INestApplication;
    let createdUser: any;
    const email = `refresh-${Date.now()}@example.com`;
    const password = 'securePassword';

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        app = moduleFixture.createNestApplication();
        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    let deviceA: any;
    let deviceB: any;

    it('1. Create User', async () => {
        await request(app.getHttpServer())
            .post('/users')
            .send({ email, password })
            .expect(201);
    });

    it('2. Login Device A and Device B', async () => {
        // Device A
        const responseA = await request(app.getHttpServer())
            .post('/auth/login')
            .send({ email, password })
            .expect(201);
        deviceA = responseA.body;
        expect(deviceA.access_token).toBeDefined();
        expect(deviceA.refresh_token).toBeDefined();

        // Device B
        const responseB = await request(app.getHttpServer())
            .post('/auth/login')
            .send({ email, password })
            .expect(201);
        deviceB = responseB.body;
        expect(deviceB.access_token).toBeDefined();
        expect(deviceB.refresh_token).toBeDefined();

        expect(deviceA.refresh_token).not.toEqual(deviceB.refresh_token);
    });

    it('3. Refresh Device A', async () => {
        const response = await request(app.getHttpServer())
            .post('/auth/refresh')
            .set('Authorization', `Bearer ${deviceA.refresh_token}`)
            .expect(201);

        expect(response.body.access_token).toBeDefined();
        deviceA = response.body;
    });

    it('4. Logout Device A', async () => {
        await request(app.getHttpServer())
            .post('/auth/logout')
            .set('Authorization', `Bearer ${deviceA.access_token}`)
            .send({ refreshToken: deviceA.refresh_token })
            .expect(201);
    });

    it('5. Fail to refresh Device A after logout', async () => {
        await request(app.getHttpServer())
            .post('/auth/refresh')
            .set('Authorization', `Bearer ${deviceA.refresh_token}`)
            .expect(403);
    });

    it('6. Device B should still work', async () => {
        const response = await request(app.getHttpServer())
            .post('/auth/refresh')
            .set('Authorization', `Bearer ${deviceB.refresh_token}`)
            .expect(201);
        expect(response.body.access_token).toBeDefined();
    });
});
