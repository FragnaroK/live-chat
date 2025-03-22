import request from 'supertest';
import server from '@Server/index';
import type { ChatServer } from '@Server';
import { API, Values } from '@Server/constants';

describe('Server', () => {
    let app: ChatServer;
    const endpoint = API.HEALTH.path;

    beforeAll(async () => {
        app = await server;
    });

    afterAll(async () => {
        if (app?.isActive) {
            await app.stop();
        }
    });

    beforeEach(async () => {
        expect(app).toBeDefined();
        expect(app.app).toBeDefined();
    });

    describe(`GET ~ ${endpoint}`, () => {
        test('should check server connection', async () => {
            const response = await request(app.app).get(endpoint).expect(Values.HttpStatus.OK);
            expect(response.body.status).toEqual('Noice!');
        });

        test('should return 404 for unknown endpoint', async () => {
            const response = await request(app.app).get('/unknown-endpoint').expect(Values.HttpStatus.NOT_FOUND);
        });
    });

    describe(`STOP ~ ChatServer`, () => {
        test('should stop the server and remove all connections', async () => {
            const stoppedSuccess = await app.stop();
            expect(stoppedSuccess).toBe(true);
            expect(app.isActive).toBe(false);
        });

        test('should throw error due to server already stopped', async () => {
            const stoppedSuccess = await app.stop();
            expect(stoppedSuccess).toBe(false);
            expect(app.isActive).toBe(false);
        });
    });

    describe(`START ~ ChatServer`, () => {
        test('should start the server', async () => {
            await app.start().then(() => {
                expect(app.isActive).toBe(true);
            });
        });

        test('should throw error due to server already started', async () => {
            expect(app.isActive).toBe(true);
            await app.start().then(() => {
                expect(app.isActive).toBe(true);
            });
        });
    });
});
