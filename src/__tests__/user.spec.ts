import request from 'supertest';
import server from '@Server/index';
import type { ChatUserSchema, CleanChatUserSchema } from '@Interface/schemas';
import ChatUser from '@Model/user';
import type { ChatServer } from '@Server';
import TestAgent from 'supertest/lib/agent';
import Routes from '@Server/constants/routes';
import AppError from '@Server/classes/error';
import Values from '@Server/constants/values';

describe('Users API', () => {
    let serverInstance: ChatServer;
    const endpoint = '/chat/users';
    let user: Partial<ChatUserSchema> = {
        username: 'TestUser',
        password: 'testpassword',
    };

    beforeAll(async () => {
        serverInstance = await server;

        await ChatUser.deleteMany({});

        return serverInstance;
    });

    afterAll(async () => {
        if (serverInstance) {
            await serverInstance.stop();
        }
    });

    beforeEach(async () => {
        expect(serverInstance).toBeDefined();
        expect(serverInstance.app).toBeDefined();
    });

    describe(`POST ~ ${Routes.ROOT.USERS.SIGNUP.path}`, () => {
        test('should create a user', async () => {
            const response = await request(serverInstance.app).post(Routes.ROOT.USERS.SIGNUP.path).send(user).expect(201);

            const createdUser = response.body;

            expect(createdUser.username).toBe(user.username);
            expect(createdUser).toHaveProperty('userId');
            expect(createdUser).toHaveProperty('token');
        });

        test('should reject invalid payload', async () => {
            const invalidPayload = { username: 'TestUserNoPassword' }; // Missing `username`

            const response = await request(serverInstance.app)
                .post(Routes.ROOT.USERS.SIGNUP.path)
                .send(invalidPayload)
                .expect(Values.HttpStatus.BAD_REQUEST);

            expect(response.body).toHaveProperty('code');
            expect(response.body.code).toBe(new AppError('MISSING_VALUE', 'BAD_REQUEST').code);
        });
    });

    describe(`GET ~ ${Routes.ROOT.USERS.LOGIN.path}`, () => {
        test('should fetch an existing user', async () => {
            const responsePOST = await request(serverInstance.app)
                .post(Routes.ROOT.USERS.LOGIN.path)
                .send(user)
                .set('Accept', 'application/json')
                .set('Content-Type', 'application/json')
                .set('x-query-reason', 'NEW')
                .expect(200);
        });

        test('should return 404 for non-existent user', async () => {
            const response = await request(serverInstance.app)
                .post(Routes.ROOT.USERS.LOGIN.path)
                .send({
                    username: 'unknownUser',
                    password: 'unknownPassword'
                })
                .set('Accept', 'application/json')
                .set('Content-Type', 'application/json')
                .set('x-query-reason', 'NEW')
                .expect(404);

            expect(response.body).toHaveProperty('code');
            expect(response.body.code).toBe(new AppError('NOT_FOUND', 'NOT_FOUND').code);
        });
    });
});
