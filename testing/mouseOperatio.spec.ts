// click
//dboubleclick
//right click
//mouse hover
//drag and drop
//scroll down -scrollintoview
import { test, expect } from '@playwright/test';
test("validate mouse",async function({page}){
await page.goto('https://demo.guru99.com/test/simple_context_menu.html')
//await page.getByText('Double-Click Me To See Alert').dblclick()
await page.getByText('Double-Click Me To See Alert').click({clickCount:2})
await page.getByText('right click me').click({button:'right'})
await page.getByText('Edit').click();



})

test(" mouse hover",async function({page}){

    await page.goto('')
    await page.getByText('Add-ons',{exact: true}).hover()
    await expect(page.getByTestId('test-id-Extra Seat')).toBeVisible()

})

test("drag and drop",async function({page}){
await page.goto('https://jqueryui.com/resources/demos/droppable/default.html')
const source = page.locator('#draggable');
const target = page.locator('#droppable');

await source.dragTo(target)
await page.waitForTimeout(3000)

})

test("Scroll down",async function({page}){
await page.goto('https://playwright.dev/docs/locators')

// const text= await page.locator('locate-in-shadow-dom').textContent();
// console.log(text);
// await page.locator('.pagination-nav__label').last().click()
// await page.locator("[href='#locate-by-role']").first().click()
await page.locator('.pagination-nav__label').last().scrollIntoViewIfNeeded()
await page.locator('.pagination-nav__label').last().click()
})