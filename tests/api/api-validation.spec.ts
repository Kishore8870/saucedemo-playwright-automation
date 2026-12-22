// These tests target JSONPlaceholder, a public practice API. They do NOT test SauceDemo.
import { expect, test } from '@playwright/test';

test.describe('Public practice API (JSONPlaceholder) @regression', () => {
  test('TC-API-01 returns a single post @smoke', async ({ request }) => {
    const response = await request.get('/posts/1');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toMatchObject({ id: 1, userId: 1 });
  });

  test('TC-API-02 returns 404 for a missing post', async ({ request }) => {
    const response = await request.get('/posts/999999');
    expect(response.status()).toBe(404);
  });

  test('TC-API-03 accepts a new post', async ({ request }) => {
    const data = { title: 'qa', body: 'portfolio', userId: 1 };
    const response = await request.post('/posts', { data });
    expect(response.status()).toBe(201);
    expect(await response.json()).toMatchObject(data);
  });
});
