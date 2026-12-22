import users from '../../test-data/users.json';
import type { Customer, LoginCase } from '../types/test-types';

export const standardUser = users.standardUser;
export const invalidLogins: LoginCase[] = users.invalidLogins;

export const customer: Customer = { firstName: 'Test', lastName: 'User', postalCode: '638001' };

export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
} as const;
