import request from 'supertest';
import ChatMessage from '@Models/message';
import server from '@/index';
import type { ChatMessageSchema } from '@Types';
import formatDate from '@Utils/formatDate';
import type { ChatServer } from '@/server';

describe('MESSAGES - Concurrent Requests', () => {
    const endpoint = '/chat/messages';
    let serverInstance: ChatServer;

    beforeAll(async () => {
        serverInstance = await server;
        return serverInstance;
    });

    beforeEach(async () => {
        expect(serverInstance).toBeDefined();
        expect(serverInstance.app).toBeDefined();

        // Empty the database
        await ChatMessage.deleteMany({});
    });

    afterAll(async () => {
        if (serverInstance) {
            await serverInstance.stop();
        }
    });

    test('should handle multiple message creations', async () => {
        const messageCount = 50;
        const messages: ChatMessageSchema[] = Array.from({ length: messageCount }, (_, index) => ({
            message: `Message ${index + 1}`,
            timestamp: formatDate(new Date().toString()),
            user: {
                color: `#${Math.floor(Math.random() * 16777215)}`,
                userId: crypto.randomUUID(),
                username: `User${index + 1}`,
            },
        }));

        const postPromises = messages.map((payload) =>
            request(serverInstance.app)
                .post(endpoint)
                .send(payload)
                .set('Content-Type', 'application/json')
                .set('Accept', 'application/json')
                .expect(201),
        );

        const postResponses = await Promise.all(postPromises);

        postResponses.forEach((response, index) => {
            expect(response.body).toMatchObject(messages[index]);
        });

        const getResponse = await request(serverInstance.app).get(endpoint).expect(200);
        const fetchedMessages = getResponse.body;

        expect(Array.isArray(fetchedMessages)).toBe(true);
        expect(fetchedMessages.length).toBe(messageCount);

        messages.forEach((message) => {
            expect(fetchedMessages).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        message: message.message,
                        timestamp: message.timestamp,
                        user: expect.objectContaining({
                            color: message.user.color,
                            userId: message.user.userId,
                            username: message.user.username,
                        }),
                    }),
                ]),
            );
        });
    });
});
