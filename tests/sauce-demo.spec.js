const { test, expect } = require('@playwright/test');

test('Swag Labs: login and add a product to the cart', async ({ page }) => {
  await test.step('Verify the welcome text and login instructions', async () => {
    await page.goto('/');
    await expect(page.getByText('Swag Labs', { exact: true })).toBeVisible();
    await expect(page.getByText('Accepted usernames are:', { exact: true })).toBeVisible();
  });

  await test.step('Fill in and submit the demo login form', async () => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login', exact: true }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  await test.step('Add the backpack to the cart and open the cart page', async () => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    const cart = page.locator('[data-test="shopping-cart-link"]');
    await expect(cart).toHaveText('1');
    await cart.click();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(page.getByText('Your Cart', { exact: true })).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  });
});
