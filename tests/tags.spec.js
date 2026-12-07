import {test,expect} from '@playwright/test'

test('works', async()=>{
  expect(1+1).toBe(2)
})

test.fixme('broke', async()=>{
  expect(1+1).toBe(3)
})