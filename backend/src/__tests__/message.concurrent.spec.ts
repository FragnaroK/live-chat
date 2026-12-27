import request from 'supertest';
import ChatMessage from '@Model/message';
import server from '@Server/index';
import type { ChatMessageSchema, CleanChatUserSchema } from '@Interface/schemas';
import type { ChatServer } from '@Server';
import ChatUser from '@Server/models/user';
import { Values, API } from '@Server/constants';

describe('MESSAGES - Concurrent Requests', () => {
    let serverInstance: ChatServer;
    let headers: any = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    };
    let user: CleanChatUserSchema;
    let messageUser: Omit<CleanChatUserSchema, 'token'>;

    beforeAll(async () => {
        serverInstance = await server;

        await ChatUser.deleteMany({});

        const createUser = await request(serverInstance.app)
            .post(`${API.VERSION}${API.ROOT.USERS.SIGNUP.path}`)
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
            Authorization: `Bearer ${user.token}`,
            'x-query-reason': 'QUERY',
        };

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

        await ChatMessage.deleteMany({});
    });

    afterAll(async () => {
        await ChatUser.deleteMany({});
        await ChatMessage.deleteMany({});

        if (serverInstance) {
            await serverInstance.stop();
        }
    });

    test('should handle multiple message creations', async () => {
        const messageCount = 50;
        const messages: Partial<ChatMessageSchema>[] = Array.from({ length: messageCount }, (_, index) => ({
            message: `Message ${index + 1}`,
            user: messageUser,
        }));

        const postPromises = messages.map((msg) =>
            request(serverInstance.app)
                .post(`${API.VERSION}${API.ROOT.MESSAGES.path}`)
                .send(msg)
                .set(headers)
                .expect(Values.HttpStatus.CREATED),
        );

        const postResponses = await Promise.all(postPromises);

        postResponses.forEach((response, index) => {
            expect(response.body).toMatchObject(messages[index]);
        });

        const getResponse = await request(serverInstance.app)
            .get(`${API.VERSION}${API.ROOT.MESSAGES.path}`)
            .set(headers)
            .expect(Values.HttpStatus.OK);

        const fetchedMessages = getResponse.body;

        expect(Array.isArray(fetchedMessages)).toBe(true);
        expect(fetchedMessages.length).toBe(messageCount);

        messages.forEach((message) => {
            expect(fetchedMessages).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        message: message.message,
                        user: expect.objectContaining({
                            color: message?.user?.color,
                            userId: message?.user?.userId,
                            username: message?.user?.username,
                        }),
                    }),
                ]),
            );
        });
    });
});
