import{test,expect}from '@playwright/test'

test('tables',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

const table=await page.locator('//table[@id="productTable"]')

const column=await table.locator('thead tr th')

console.log('number of column :',await column.count())

const row=await table.locator('tbody tr')

console.log('number of rows :',await row.count())

await expect(await column.count()).toBe(4)

await expect(await row.count()).toBe(5)

// const checkbox=row.filter({
//   has:page.locator('td'),
//   hasText: 'Smartwatch'

// })

// await checkbox.locator('input').check()

await selectoption(page,row,'Smartphone')
await selectoption(page,row,'Wireless Earbuds')
await selectoption(page,row,'Tablet')


await page.waitForTimeout(3000)

})

async function selectoption(page,row,name){

    const checkbox=row.filter({

        has:page.locator('td'),
        hasText:name

    })

await checkbox.locator('input').check()

}