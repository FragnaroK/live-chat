import request from 'supertest';
import server from '@Server/index';
import type { ChatUserSchema } from '@Interface/schemas';
import ChatUser from '@Model/user';
import type { ChatServer } from '@Server';
import { MissingValues, NotFoundError } from '@Class/error';

describe('Users API', () => {
    let serverInstance: ChatServer;
    const endpoint = '/chat/users';
    const validPayload: Omit<ChatUserSchema, 'userId'> = {
        color: '#000000',
        username: 'TestSubject',
    };

    beforeAll(async () => {
        serverInstance = await server;
    });

    afterAll(async () => {
        if (serverInstance) {
            await serverInstance.stop();
        }
    });

    beforeEach(async () => {
        expect(serverInstance).toBeDefined();
        expect(serverInstance.app).toBeDefined();

        // Clear the database before each test
        await ChatUser.deleteMany({});
    });

    describe(`GET ~ ${endpoint}`, () => {
        test('should fetch all users (empty list initially)', async () => {
            const response = await request(serverInstance.app).get(endpoint).expect(200);
            const users = response.body;

            expect(Array.isArray(users)).toBe(true);
            expect(users.length).toBe(0);
        });
    });

    describe(`POST ~ ${endpoint}`, () => {
        test('should create a user', async () => {
            const response = await request(serverInstance.app)
                .post(endpoint)
                .send(validPayload)
                .set('Content-Type', 'application/json')
                .set('Accept', 'application/json')
                .expect(201);

            const createdUser = response.body;

            expect(createdUser).toMatchObject(validPayload);
            expect(createdUser).toHaveProperty('userId');
            expect(createdUser.userId).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
        });

        test('should reject invalid payload', async () => {
            const invalidPayload = { color: '#000000' }; // Missing `username`

            const response = await request(serverInstance.app)
                .post(endpoint)
                .send(invalidPayload)
                .set('Content-Type', 'application/json')
                .set('Accept', 'application/json')
                .expect(400);

            expect(response.body).toHaveProperty('code');
            expect(response.body.code).toBe(new MissingValues().code);
        });
    });

    describe(`GET ~ ${endpoint}/:userId`, () => {
        test('should fetch an existing user', async () => {
            const responsePOST = await request(serverInstance.app)
                .post(endpoint)
                .send(validPayload)
                .set('Content-Type', 'application/json')
                .set('Accept', 'application/json')
                .expect(201);

            const createdUser = responsePOST.body;

            const responseGET = await request(serverInstance.app).get(`${endpoint}/${createdUser.userId}`).expect(200);
            const fetchedUser = responseGET.body;

            expect(fetchedUser).toMatchObject(createdUser);
        });

        test('should return 404 for non-existent user', async () => {
            const invalidUserId = '00000000-0000-0000-0000-000000000000';

            const response = await request(serverInstance.app).get(`${endpoint}/${invalidUserId}`).expect(404);

            expect(response.body).toHaveProperty('code');
            expect(response.body.code).toBe(new NotFoundError().code);
        });
    });
});
