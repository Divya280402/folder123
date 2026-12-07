
import { test, expect } from '@playwright/test'

test('frames', async ({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/')

    const allframes = page.frames()
    console.log('total frames :', allframes.length);

    const frame1 = page.frame({
        url: 'https://ui.vision/demo/webtest/frames/frame_1'
    })
    await frame1.locator('//input[@name="mytext1"]').fill('Divya')
    await page.waitForTimeout(3000)


    const frame3 = page.frame({
        url: 'https://ui.vision/demo/webtest/frames/frame_3'
    })
    await frame3.locator('//input[@name="mytext3"]').fill('Divya')
    await page.waitForTimeout(3000)

    const childframe = frame3.childFrames()
    await childframe[0].locator('//div[@id="i6"]').click()
    await page.waitForTimeout(3000)

    await childframe[0].locator('//span[text()="Next"]').click()
    await page.waitForTimeout(3000)


    await childframe[0].locator('//input[@type="text"]').fill('Divya')
    await page.waitForTimeout(3000)

})