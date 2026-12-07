const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');

setDefaultTimeout(60000);

let browser, page;
let username;
const password = 'Divya*28';

Before(async function () {
  browser = await chromium.launch({ headless: false });
  page = await browser.newPage();
});

After(async function () {
  await browser.close();
});

Given('I open the Demoblaze website', async function () {
  await page.goto('https://www.demoblaze.com/');
});

When('I sign up with a new unique user', async function () {
  username = 'Divya28';
  await page.click('#signin2');
  await page.fill('#sign-username', username);
  await page.fill('#sign-password', password);
  const [dialog] = await Promise.all([
    page.waitForEvent('dialog'),
    page.click("button[onclick='register()']")
  ]);
  console.log('SIGNUP ALERT:', dialog.message());
  await dialog.accept();
});

When('I login with the same user', async function () {
  await page.click('#login2');
  await page.fill('#loginusername', username);
  await page.fill('#loginpassword', password);
  await page.click("button[onclick='logIn()']");
});

Then('I should see the welcome message', async function () {
  await expect(page.locator('#nameofuser')).toBeVisible({ timeout: 15000 });
});