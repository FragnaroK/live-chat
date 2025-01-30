import type { JestConfigWithTsJest } from 'ts-jest';

const config: JestConfigWithTsJest = {
    verbose: true,
    transform: {
        '^.+\\.ts?$': [
            'ts-jest',
            {
                useESM: true,
            },
        ],
    },
    testTimeout: 15000,
    extensionsToTreatAsEsm: ['.ts'],
    moduleNameMapper: {
        '^(\\.{1,2}/.*)\\.js$': '$1',
        '@/(.*)': ['<rootDir>/src/$1'],
        '^@Util/(.*)$': '<rootDir>/src/utils/$1',
        '^@Controller/(.*)$': '<rootDir>/src/controllers/$1',
        '^@Types/(.*)$': '<rootDir>/src/types/$1',
        '^@Model/(.*)$': '<rootDir>/src/models/$1',
        '^@Interface/(.*)$': '<rootDir>/src/interfaces/$1',
        '^@Middleware/(.*)$': '<rootDir>/src/middlewares/$1',
        '^@Config/(.*)$': '<rootDir>/src/config/$1',
        '^@Listener/(.*)$': '<rootDir>/src/listeners/$1',
    },
};

export default config;
