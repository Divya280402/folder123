import { test, expect } from '@playwright/test'

test('amazon select Books', async ({page})=>{
  await page.goto('https://www.amazon.in/')

  await page.locator('#searchDropdownBox').selectOption('Books')

  await expect(page.locator('#searchDropdownBox')).toHaveValue('search-alias=stripbooks');

  await page.waitForTimeout(3000)
});