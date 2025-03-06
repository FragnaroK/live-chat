import request from 'supertest';
import ChatMessage from '@Model/message';
import server from '@Server/index';
import type { ChatMessageSchema } from '@Interface/schemas';
import type { ChatServer } from '@Server';
import { MissingValues } from '@Class/error';

describe('Messages API', () => {
    const endpoint = '/chat/messages';
    let serverInstance: ChatServer;

    beforeAll(async () => {
        serverInstance = await server;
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

    describe('GET /chat/messages', () => {
        test('should GET all the messages', async () => {
            const response = await request(serverInstance.app).get(endpoint).expect(200);
            const messages = response.body;

            expect(Array.isArray(messages)).toBe(true); // Should return an array
            expect(messages.length).toBe(0); // Should initially be empty
        });
    });

    describe('POST /chat/messages', () => {
        test('should POST a message', async () => {
            const payload: Partial<ChatMessageSchema> = {
                message: 'This is a test message',
                user: {
                    color: '#000000',
                    userId: crypto.randomUUID(),
                    username: `TestSubject`,
                },
            };

            const response = await request(serverInstance.app)
                .post(endpoint)
                .send(payload)
                .set('Content-Type', 'application/json')
                .set('Accept', 'application/json')
                .expect(201);

            const messageSent = response.body;

            expect(messageSent).toMatchObject(payload);
        });

        test('should reject invalid payload', async () => {
            const invalidPayload = { message: 'This is a message' }; // Missing `username`

            const response = await request(serverInstance.app)
                .post(endpoint)
                .send(invalidPayload)
                .set('Content-Type', 'application/json')
                .set('Accept', 'application/json')
                .expect(400);

            expect(response.body).toHaveProperty('code');
            expect(response.body.code).toBe(new MissingValues().code);
        });

        test('should accept forbidden payload', async () => {
            const forbiddenPayload = {
                message: '<script> alert("hello there") </script>',
                user: {
                    color: '#000000',
                    userId: crypto.randomUUID(),
                    username: `TestSubject`,
                },
            }; // Missing `username`

            const response = await request(serverInstance.app)
                .post(endpoint)
                .send(forbiddenPayload)
                .set('Content-Type', 'application/json')
                .set('Accept', 'application/json')
                .expect(201);

            const messageSent = response.body;

            expect(messageSent).toMatchObject({
                ...forbiddenPayload,
                message: 'User message deleted due to forbidden content'
            });
        });
    });
});
