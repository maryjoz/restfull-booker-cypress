module.exports = {
    env: {
        browser: true,
        es2021: true,
        node: true,
        'cypress/globals': true
    },
    extends: [
        'eslint:recommended',
        'plugin:cypress/recommended'
    ],
    plugins: [
        'cypress'
    ],
    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module'
    },
    rules: {
        // Cypress specific rules
        'cypress/no-assigning-return-values': 'error',
        'cypress/no-unnecessary-waiting': 'error',
        'cypress/assertion-before-screenshot': 'warn',
        'cypress/no-force': 'warn',
        'cypress/no-async-tests': 'error',

        // General JavaScript rules
        'indent': ['error', 2],
        'linebreak-style': ['error', 'windows'],
        'quotes': ['error', 'single'],
        'semi': ['error', 'never'],
        'no-unused-vars': ['warn', { 'argsIgnorePattern': '^_' }],
        'no-console': 'warn',
        'prefer-const': 'error',
        'no-var': 'error'
    },
    ignorePatterns: [
        'node_modules/',
        'cypress/videos/',
        'cypress/screenshots/'
    ]
}