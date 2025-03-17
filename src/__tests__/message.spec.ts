import request from 'supertest';
import ChatMessage from '@Model/message';
import server from '@Server/index';
import type { ChatMessageSchema, CleanChatUserSchema } from '@Interface/schemas';
import type { ChatServer } from '@Server';
import AppError from '@Server/classes/error';
import ChatUser from '@Server/models/user';
import Routes from '@Server/constants/routes';
import Values from '@Server/constants/values';

describe('Messages API', () => {
    const endpoint = '/chat/messages';
    let headers: any = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    }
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
            .set(headers)
            .set('x-query-reason', 'NEW')
            .expect(Values.HttpStatus.CREATED);

        user = createUser.body;

        expect(user).toBeDefined();
        expect(user).toHaveProperty('userId');
        expect(user).toHaveProperty('token');

        messageUser = {
            userId: user.userId,
            username: user.username,
            color: user.color,
        };

        headers = {
            ...headers,
            'x-user-id': user.userId,
            'Authorization': `Bearer ${user.token}`,
            'x-query-reason': 'QUERY'
        }


        return serverInstance;
    });

    beforeEach(async () => {
        expect(serverInstance).toBeDefined();
        expect(serverInstance.app).toBeDefined();

        expect(user).toBeDefined();
        expect(user).toHaveProperty('userId');
        expect(user).toHaveProperty('token');

        expect(messageUser).toBeDefined();
        expect(messageUser).toHaveProperty('userId');
        expect(messageUser).toHaveProperty('username');
        expect(messageUser).toHaveProperty('color');

        // Empty the database before each test
        await ChatMessage.deleteMany({});
    });

    afterAll(async () => {
        if (serverInstance) {
            await serverInstance.stop();
        }
    });

    describe(`GET ${Routes.ROOT.MESSAGES.path}`, () => {
        test('should GET all the messages', async () => {
            const response = await request(serverInstance.app)
                .get(Routes.ROOT.MESSAGES.path)
                .set(headers)
                .set('x-query-reason', 'QUERY')
                .expect(Values.HttpStatus.OK);
            const messages = response.body;

            expect(Array.isArray(messages)).toBe(true); // Should return an array
            expect(messages.length).toBe(0); // Should initially be empty
        });
    });

    describe(`POST ${Routes.ROOT.MESSAGES.path}`, () => {
        test('should POST a message', async () => {
            const payload: Partial<ChatMessageSchema> = {
                message: 'This is a test message',
                user: messageUser,
            };

            const response = await request(serverInstance.app)
                .post(Routes.ROOT.MESSAGES.path)
                .send(payload)
                .set(headers)
                .set('x-query-reason', 'QUERY')
                .expect(Values.HttpStatus.CREATED);

            const messageSent = response.body;

            expect(messageSent).toMatchObject(payload);
        });

        test('should reject invalid payload', async () => {
            const invalidPayload = { message: 'This is a message' }; // Missing `username`

            const response = await request(serverInstance.app)
                .post(Routes.ROOT.MESSAGES.path)
                .send(invalidPayload)
                .set(headers)
                .set('x-query-reason', 'QUERY')
                .expect(Values.HttpStatus.BAD_REQUEST);

            expect(response.body).toHaveProperty('code');
            expect(response.body.code).toBe(new AppError('MISSING_VALUE', 'BAD_REQUEST').code);
        });

        test('should accept forbidden payload', async () => {
            const forbiddenPayload = {
                message: '<script> alert("hello there") </script>',
                user: messageUser,
            };

            const response = await request(serverInstance.app)
                .post(Routes.ROOT.MESSAGES.path)
                .send(forbiddenPayload)
                .set(headers)
                .set('x-query-reason', 'QUERY')
                .expect(Values.HttpStatus.CREATED);

            const messageSent = response.body;

            expect(messageSent).toMatchObject({
                ...forbiddenPayload,
                message: 'User message deleted due to forbidden content',
            });
        });
    });
});
