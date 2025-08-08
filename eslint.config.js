const tseslint = require('@typescript-eslint/eslint-plugin');
const js = require('@eslint/js');
const tsParser = require('@typescript-eslint/parser');
const prettierPlugin = require('eslint-plugin-prettier');
const prettierRecommended = require('eslint-plugin-prettier/recommended');

module.exports = [
  {
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: 'tsconfig.json',
        sourceType: 'module',
      },
      globals: {
        process: 'readonly', // Define process as a global variable (readonly)
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
      // prettier: prettierPlugin,
    },
    files: ['**/*.ts'],
    rules: {
      'no-var': 'error', // ✅ Enforce let/const
      'no-console': 'warn',
      '@typescript-eslint/interface-name-prefix': 'off',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
  prettierRecommended,
];
