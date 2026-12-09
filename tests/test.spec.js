
const { test, expect } = require('@playwright/test');

test('My first Playwright test', async ({ page }) => {

    // Open website
    await page.goto('https://www.google.com');

    // Verify page title
    await expect(page).toHaveTitle(/Google/);

    // Print page title
    console.log(await page.title());

});


test('Login test', async ({ page }) => {

    // Navigate to application
    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('#user-name')
        .fill('standard_user');

    // Enter password
    await page.locator('#password')
        .fill('secret_sauce');

    // Click login button
    await page.locator('#login-button')
        .click();

    // Verify successful login
    await expect(page)
        .toHaveURL(/inventory/);

    // Verify products page
    await expect(page.locator('.title'))
        .toHaveText('Products');

});
