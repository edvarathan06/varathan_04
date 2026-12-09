const {test , expect} = require('@playwright/test')
test('Start to learning', async ({page}) => {
    await page.goto('https://www.google.com/');
    await expect(page).toHaveTitle('Google');
    console.log(await page.title());

} )



