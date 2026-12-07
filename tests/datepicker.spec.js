import{test,expect} from '@playwright/test'


test('date picker',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/')

// await page.locator('#datepicker').fill('11/02/2026')

await page.locator('#datepicker').click()

const date='28'
const month='April'
const year='2029'

while(true){

    const currentmonth=await page.locator('.ui-datepicker-month').textContent()
    const currentyear=await page.locator('.ui-datepicker-year').textContent()

    if(month==currentmonth && year==currentyear){
        break
    }
    
    await page.locator('//span[text()="Next"]').click()

}

await page.waitForTimeout(3000)

await page.locator(`//a[@class="ui-state-default"][text()="${date}"]`).click()

await page.waitForTimeout(2000)

})