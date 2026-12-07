import {test, expect}from '@playwright/test'

test('home page', async({page})=>{

await page.goto('https://www.demoblaze.com/index.html')

await page.locator('#login2').click()

await page.locator('#loginusername').fill('hevin')

await page.fill('#loginpassword','hevin123')

await page.click('//button[text()="Log in"]')

await page.waitForTimeout(5000)

})

