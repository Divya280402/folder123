
const { test, expect } = require('@playwright/test')
test('prompt', async ({page})=>{

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')

    page.once('dialog', async dialog=>{

        console.log('alert type :', dialog.type())
        console.log('alert message :', dialog.message())

        await page.waitForTimeout(3000)
        await dialog.accept('Hello Playwright')

    })

    await page.locator('//button[text()="Click for JS Prompt"]').click()

    await expect(page.getByText('You entered: Hello Playwright')).toBeVisible()

})

