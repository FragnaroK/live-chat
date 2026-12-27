import request from 'supertest';
import server from '@Server/index';
import type { ChatUserSchema } from '@Interface/schemas';
import ChatUser from '@Model/user';
import type { ChatServer } from '@Server';
import { API, Values } from '@Server/constants';
import AppError from '@Server/classes/error';

describe('Users API', () => {
    const signupendpoint = `${API.VERSION}${API.ROOT.USERS.SIGNUP.path}`;
    const loginendpoint = `${API.VERSION}${API.ROOT.USERS.LOGIN.path}`;
    let serverInstance: ChatServer;
    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'x-query-reason': 'NEW',
    };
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
        await ChatUser.deleteMany({});

        if (serverInstance) {
            await serverInstance.stop();
        }
    });

    beforeEach(async () => {
        expect(serverInstance).toBeDefined();
        expect(serverInstance.app).toBeDefined();
    });

    describe(`POST ~ ${API.ROOT.USERS.SIGNUP.path}`, () => {
        test('should create a user', async () => {
            const response = await request(serverInstance.app)
                .post(signupendpoint)
                .send(user)
                .expect(Values.HttpStatus.CREATED);

            const createdUser = response.body;

            expect(createdUser.username).toBe(user.username);
            expect(createdUser).toHaveProperty('userId');
            expect(createdUser).toHaveProperty('token');
        });

        test('should reject invalid payload', async () => {
            const invalidPayload = { username: 'TestUserNoPassword' }; // Missing `username`

            const response = await request(serverInstance.app)
                .post(signupendpoint)
                .send(invalidPayload)
                .expect(Values.HttpStatus.BAD_REQUEST);

            expect(response.body).toHaveProperty('code');
            expect(response.body.code).toBe(new AppError('MISSING_VALUE', 'BAD_REQUEST').code);
        });
    });

    describe(`GET ~ ${API.ROOT.USERS.LOGIN.path}`, () => {
        test('should fetch an existing user', async () => {
            await request(serverInstance.app)
                .post(loginendpoint)
                .send(user)
                .set(headers)
                .expect(Values.HttpStatus.OK);
        });

        test('should return 404 for non-existent user', async () => {
            const response = await request(serverInstance.app)
                .post(loginendpoint)
                .send({
                    username: 'unknownUser',
                    password: 'unknownPassword',
                })
                .set(headers)
                .expect(Values.HttpStatus.NOT_FOUND);

            expect(response.body).toHaveProperty('code');
            expect(response.body.code).toBe(new AppError('NOT_FOUND', 'NOT_FOUND').code);
        });
    });
});
