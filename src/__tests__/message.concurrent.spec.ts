import request from 'supertest';
import ChatMessage from '@Model/message';
import server from '@Server/index';
import type { ChatMessageSchema, CleanChatUserSchema } from '@Interface/schemas';
import type { ChatServer } from '@Server';
import ChatUser from '@Server/models/user';
import Routes from '@Server/constants/routes';
import TestAgent from 'supertest/lib/agent';

describe('MESSAGES - Concurrent Requests', () => {
    const endpoint = Routes.ROOT.MESSAGES.path;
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

        expect(user).toBeDefined();
        expect(user).toHaveProperty('userId');
        expect(user).toHaveProperty('token');

        await ChatMessage.deleteMany({});
    });

    afterAll(async () => {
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

        const postPromises = messages.map((payload) =>
            request(serverInstance.app)
                .post(endpoint)
                .send(payload)
                .set('Accept', 'application/json')
                .set('Content-Type', 'application/json')
                .set('x-user-id', user.userId)
                .set('x-query-reason', 'QUERY')
                .set('Authorization', `Bearer ${user.token}`)
                .expect(201),
        );

        const postResponses = await Promise.all(postPromises);

        postResponses.forEach((response, index) => {
            expect(response.body).toMatchObject(messages[index]);
        });

        const getResponse = await request(serverInstance.app)
            .get(endpoint)
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json')
            .set('x-user-id', user.userId)
            .set('x-query-reason', 'QUERY')
            .set('Authorization', `Bearer ${user.token}`)
            .expect(200);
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
