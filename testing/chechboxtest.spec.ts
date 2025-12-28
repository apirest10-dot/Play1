import { test, expect } from '@playwright/test';
test("validate checkbox",async function({page}){
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
 await page.locator('[value=radio1]').click()
 await expect(page.locator('[value=radio1]')).toBeChecked();


})

//click
//check it works for only raDIO BUTTONS
//toBeChecked()



// timeout: 50000,
//   expect:{
//     timeout: 3000
//   },

//test.describe.configure({timeout: 30000})
