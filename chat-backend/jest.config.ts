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
        '^@Utils/(.*)$': '<rootDir>/src/utils/$1',
        '^@Controllers/(.*)$': '<rootDir>/src/controllers/$1',
        '^@Types/(.*)$': '<rootDir>/src/types/$1',
        '^@Models/(.*)$': '<rootDir>/src/models/$1',
    },
};

export default config;
