import request from 'supertest';
import server from '@/index';
import type { ChatServer } from '@/server';

describe('API', () => {
    let serverInstance: ChatServer;
    const endpoint = '/chat';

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
    });

    describe(`GET ~ ${endpoint}`, () => {
        test('should check server connection', async () => {
            const response = await request(serverInstance.app).get(endpoint).expect(200);
            expect(response.body.status).toEqual('Noice!');
        });
    });
});
