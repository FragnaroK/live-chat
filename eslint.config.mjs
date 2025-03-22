import js from "@eslint/js";
import jest from "eslint-plugin-jest";
import path from "node:path";
import love from 'eslint-config-love';
import globals from "globals";
import prettier from "eslint-plugin-prettier";
import typescriptParser from "@typescript-eslint/parser";
import typescriptEslintPlugin from '@typescript-eslint/eslint-plugin';
import {
    FlatCompat
} from "@eslint/eslintrc";
import {
    fileURLToPath
} from "node:url";

const __filename = fileURLToPath(
    import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default [{
        ignores: ["node_modules/**/*"],
    },
    ...compat.extends("prettier"),
    {

        ...love,

        files: ["src/**/*.ts", "src/**/*.js", "src/**/*.tsx", "src/**/*.jsx", "__tests__/**/*.ts"],

        plugins: {
            jest,
            prettier,
            "@typescript-eslint": typescriptEslintPlugin
        },

        languageOptions: {
            parser: typescriptParser,
            globals: {
                ...globals.node,
                ...jest.environments.globals.globals,
            },

            ecmaVersion: "latest",
            sourceType: "module",
        },

        rules: {
            "@typescript-eslint/explicit-function-return-type": "off",
            "@typescript-eslint/strict-boolean-expressions": "off",
            "@typescript-eslint/no-extraneous-class": "warn",
            "@typescript-eslint/unbound-method": "off",

            "prettier/prettier": ["error", {
                "semi": true,
                "printWidth": 115,
                "tabWidth": 4,
                "singleQuote": true,
                "bracketSpacing": true,
                "trailingComma": "all",
                "arrowParens": "always"
            }],
        },
    }
];