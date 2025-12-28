import { test, expect } from '@playwright/test';
import { hasSubscribers } from 'diagnostics_channel';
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


////if yor are the one who is developing framewor fron scratch 
//1.start writing test case
//2.create aproject in git hasSubscribers//
//3. initialise the git inside your local system git initi
//4.add the code to the local repo git add .(add all files) git add filepath
//5.commit changes to local git git commit -m"message""
//6. create an branch inside reop git branch -M master(checking branch git branch)
//7.connect with remote git repo  git remote  add origin "https://github.com/apirest10-dot/Play1.git" 
//8. push the code to the remote repo git push -u origin master

//2nd step
//any new feature
//0.Move to the master branch- git checkout master
//1. pull the changes from remote repository - git pull
//2.create a new branch  - git checkout - b branchname[feature name]
//3. star writing testcase and commit -  git commit -m "commot message"
//4.push the code to the remote repo git push -u origin newbranchname
