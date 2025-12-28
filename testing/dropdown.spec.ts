import { test, expect } from '@playwright/test';
//drop down
//static drop down
// //dynamic drop down
// test("dropdown mouse",async function({page}){
// await page.goto('https://demoqa.com/select-menu')
// //await page.locator('#withOptGroup').click()
// //await page.waitForTimeout(3000)
// //await page.getByText('Group 1, option 2').click()
// //await page.waitForTimeout(3000)
// await page.locator('div.css-1hwfws3').last().click()
// // await page.locator('#react-select-4-option-1').click()
// // await page.locator('#react-select-4-option-3').click()
// await page.waitForTimeout(3000)
// const element = await page.locator(' .css-11unzgr div').count()
// console.log(element)
// for(let i=0;i<element;i++)
// {
// await page.locator('#react-select-4-option-'+i).click()
// }
// })


test("multiple windows",async function({page}){
    await page.goto('https://gmail.com')

//wait for popup event to appear on the page without using await
const page1= page.waitForEvent('popup')//in progress
await page.locator('[target=_blank]').nth(1).click()
const newpage= await page1
await newpage.locator('//*[@id="hcfe-header"]/div[3]/div/div/div/div/div[1]/ul/li[2]/a').click()
//await expect( page.locator('.promoted-search__greeting').nth(2)).toBeVisible()
await page.waitForTimeout(5000)
await newpage.close();
await page.waitForTimeout(5000)
page.locator('#identifierId').fill("pranga2010")
await page.waitForTimeout(5000)

 })
// test("multiple windows1",async function({page}){
//     await page.goto('https://gmail.com')

// //wait for popup event to appear on the page without using await

// await page.locator('[target=_blank]').nth(1).click()
// const newpage= await page.waitForEvent('popup') 
// await newpage.locator('//*[@id="hcfe-header"]/div[3]/div/div/div/div/div[1]/ul/li[2]/a').click()
// //await expect( page.locator('.promoted-search__greeting').nth(2)).toBeVisible()
// await page.waitForTimeout(5000)
// await newpage.close();
// await page.waitForTimeout(5000)
// page.locator('#identifierId').fill("pranga2010")
// await page.waitForTimeout(5000)

// })