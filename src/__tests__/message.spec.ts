import request from 'supertest';
import ChatMessage from '@Model/message';
import server from '@Server/index';
import type { ChatMessageSchema, CleanChatUserSchema } from '@Interface/schemas';
import type { ChatServer } from '@Server';
import AppError from '@Server/classes/error';
import ChatUser from '@Server/models/user';
import Routes from '@Server/constants/routes';
import TestAgent from 'supertest/lib/agent';

describe('Messages API', () => {
    const endpoint = '/chat/messages';
    let serverInstance: ChatServer;
    let user: CleanChatUserSchema;
    let messageUser: Omit<CleanChatUserSchema, 'token'>;

    beforeAll(async () => {
        serverInstance = await server;

        await ChatUser.deleteMany({});

        const createUser = await request(serverInstance.app)
            .post(Routes.ROOT.USERS.SIGNUP.path)
            .send({
                username: 'TestUser',
                password: 'testpassword',
            })
            .set('Content-Type', 'application/json')
            .set('Accept', 'application/json')
            .expect(201);

        user = createUser.body;

        expect(user).toBeDefined();
        expect(user).toHaveProperty('userId');
        expect(user).toHaveProperty('token');

        messageUser = {
            userId: user.userId,
            username: 'TestUser',
            color: '#000000',
        };

        return serverInstance;
    });

    beforeEach(async () => {
        expect(serverInstance).toBeDefined();
        expect(serverInstance.app).toBeDefined();

        // Empty the database before each test
        await ChatMessage.deleteMany({});
    });

    afterAll(async () => {
        if (serverInstance) {
            await serverInstance.stop();
        }
    });

    describe(`GET ${endpoint}`, () => {
        test('should GET all the messages', async () => {
            const response = await request(serverInstance.app)
                .get(endpoint)
                .set('Accept', 'application/json')
                .set('Content-Type', 'application/json')
                .set('x-user-id', user.userId)
                .set('x-query-reason', 'QUERY')
                .set('Authorization', `Bearer ${user.token}`)
                .expect(200);
            const messages = response.body;

            expect(Array.isArray(messages)).toBe(true); // Should return an array
            expect(messages.length).toBe(0); // Should initially be empty
        });
    });

    describe(`POST ${endpoint}`, () => {
        test('should POST a message', async () => {
            const payload: Partial<ChatMessageSchema> = {
                message: 'This is a test message',
                user: messageUser,
            };

            const response = await request(serverInstance.app)
                .post(endpoint)
                .send(payload)
                .set('Accept', 'application/json')
                .set('Content-Type', 'application/json')
                .set('x-user-id', user.userId)
                .set('x-query-reason', 'QUERY')
                .set('Authorization', `Bearer ${user.token}`)
                .expect(201);

            const messageSent = response.body;

            expect(messageSent).toMatchObject(payload);
        });

        test('should reject invalid payload', async () => {
            const invalidPayload = { message: 'This is a message' }; // Missing `username`

            const response = await request(serverInstance.app)
                .post(endpoint)
                .send(invalidPayload)
                .set('Accept', 'application/json')
                .set('Content-Type', 'application/json')
                .set('x-user-id', user.userId)
                .set('x-query-reason', 'QUERY')
                .set('Authorization', `Bearer ${user.token}`)
                .expect(400);

            expect(response.body).toHaveProperty('code');
            expect(response.body.code).toBe(new AppError('MISSING_VALUE', 'BAD_REQUEST').code);
        });

        test('should accept forbidden payload', async () => {
            const forbiddenPayload = {
                message: '<script> alert("hello there") </script>',
                user: messageUser,
            };

            const response = await request(serverInstance.app)
                .post(endpoint)
                .send(forbiddenPayload)
                .set('Accept', 'application/json')
                .set('Content-Type', 'application/json')
                .set('x-user-id', user.userId)
                .set('x-query-reason', 'QUERY')
                .set('Authorization', `Bearer ${user.token}`)
                .expect(201);

            const messageSent = response.body;

            expect(messageSent).toMatchObject({
                ...forbiddenPayload,
                message: 'User message deleted due to forbidden content',
            });
        });
    });
});
