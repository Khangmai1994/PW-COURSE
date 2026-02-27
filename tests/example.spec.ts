import { test, expect } from '@playwright/test';
// access website material playwright 
test('has title', async ({ page }) => {
  await page.goto('https://material.playwrightvn.com/');

  // Expect a title "Tài liệu học automation test" a substring.
  await expect(page).toHaveTitle(/Tài liệu học automation test/);
});

test('Bài học 1 : Register Page (có đủ các element', async ({ page }) => {
  await page.goto('https://material.playwrightvn.com/');

  // Click vào bài học 1 
  await page.getByRole('link', { name: 
    'Bài học 1: Register Page (có đủ các element)' }).click();

  // Expects page to have a heading with the user registration.
  await expect(page.getByRole('heading', { name: 'User Registration' })).toBeVisible();
});
