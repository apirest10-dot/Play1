import { test, expect } from '@playwright/test';
test.describe.configure({timeout: 30000})

// test("validate valid username and password",async function({page}){
//    await page.goto("http://webapp.qedgetech.com/")
//    await page.locator("#username").fill("admin",{timeout:3000})
//    await expect(page.locator('#username')).toHaveValue("admin",{timeout: 30000})
//    await page.locator("#password").fill("master")
//    await expect(page.locator('#password')).toHaveValue("master")
//    await page.getByRole('button',{name: 'Login'}).click()
//    await expect(page.locator('#ewPageCaption')).toContainText('Dashboard')
//    await page.waitForTimeout(2000)
//    await expect(page.getByRole('link', { name: ' Logout' })).toBeVisible()


// })
//Three Different ways to override the default time
//1. at config lvevel #3
//2.at test level #2
//3.at step level #1

test("validate listbox",async function({page}){
await page.goto('https://practice.expandtesting.com/dropdown')
await page.setViewportSize({ width: 1950, height: 1000 })
await page.locator('#country').selectOption('DZ')
await page.waitForTimeout(2000)
await page.locator('#country').selectOption({value:'AO'})
await page.waitForTimeout(2000)
await page.locator('#country').selectOption({label:'Aruba'})
await page.waitForTimeout(2000)
await page.locator('#country').selectOption({index:5})
await page.waitForTimeout(2000)

await page.goto('https://demoqa.com/select-menu')

await page.locator('#cars').selectOption(["Volvo","Saab","Opel"])
await page.waitForTimeout(2000)
await page.locator('#cars').selectOption([{label:'Opel'},{label:'Audi'}])

})