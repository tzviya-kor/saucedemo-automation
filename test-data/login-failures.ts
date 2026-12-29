import { USERS, PASSWORD } from './users';

/** Data for the data-driven login test: each case must fail with its own error message. */
export const LOGIN_FAILURES = [
  {
    name: 'locked out user',
    username: USERS.lockedOut,
    password: PASSWORD,
    error: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    name: 'wrong password',
    username: USERS.standard,
    password: 'wrong_password',
    error: 'Epic sadface: Username and password do not match any user in this service',
  },
  {
    name: 'empty fields',
    username: '',
    password: '',
    error: 'Epic sadface: Username is required',
  },
  {
    name: 'empty password',
    username: USERS.standard,
    password: '',
    error: 'Epic sadface: Password is required',
  },
];
