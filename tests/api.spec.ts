import { test, expect } from '@playwright/test';

/**
 * Bonus: short API tests against jsonplaceholder.typicode.com (a free fake REST API for practice).
 * They use Playwright's built-in `request` fixture, which sends HTTP requests without opening a browser.
 */

// This file talks to a different site than the rest of the project
test.use({ baseURL: 'https://jsonplaceholder.typicode.com' });

test.describe('jsonplaceholder API', () => {
  test('GET /posts/1 returns the post', async ({ request }) => {
    const response = await request.get('/posts/1');

    expect(response.status()).toBe(200);
    const post = await response.json();
    expect(post.id).toBe(1);
    expect(post.userId).toBe(1);
    expect(post.title).toBeTruthy();
  });

  test('POST /posts creates a post and returns it with a new id', async ({ request }) => {
    const newPost = { title: 'Automation test', body: 'Created by Playwright', userId: 1 };

    const response = await request.post('/posts', { data: newPost });

    expect(response.status()).toBe(201);
    const created = await response.json();
    // The response contains the data we sent, plus an id given by the server
    expect(created).toMatchObject(newPost);
    expect(created.id).toBeTruthy();
  });

  test('GET a post that does not exist returns 404', async ({ request }) => {
    const response = await request.get('/posts/9999');

    expect(response.status()).toBe(404);
  });
});
