import { existsSync } from 'node:fs';

if (existsSync('.env')) process.loadEnvFile('.env');

export const env = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  // Public demo password shown on the login page. It is not a secret.
  password: process.env.SAUCE_PASSWORD || 'secret_sauce',
};
