import { test, expect } from '@playwright/test';
// test('radio button',async({page})=>{

//     await page.goto('https://testautomationpractice.blogspot.com/')

//     await page.locator('#male').check()

//     await expect(await page.locator('#male')).toBeChecked()

//     await expect(await page.locator('#male').isChecked()).toBeTruthy()

//    await page.waitForTimeout(4000)

// })

test('check box',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.locator('#monday').check()

    await expect(await page.locator('#monday')).toBeChecked()

    await expect(await page.locator('#monday').isChecked()).toBeTruthy()

    await page.waitForTimeout(3000)

    const multicheck=[
        '#monday',
        '#wednesday',
        '#friday'
    ]

    for(const days of multicheck){
        await page.locator(days).check()
    }

    await page.waitForTimeout(4000)
})