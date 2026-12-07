import{test,expect}from '@playwright/test'

test.describe('group1',()=>{
    test('check1', async({page})=>{
    await page.goto('https://demoblaze.com/')
    console.log("check1 done")
})

    test('check2', async({page})=>{
    await page.goto('https://demoblaze.com/')
    console.log("check2 done")
})
})

test.describe('group2',()=>{
    test('che1', async({page})=>{
        await page.goto('https://demoblaze.com/')
        console.log('che1 done')
    })

    test('che2', async({page})=>{
        await page.goto('https://demoblaze.com/')
        console.log('che2 done')
    })
})