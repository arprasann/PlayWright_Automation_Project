import { test, expect } from '@playwright/test';


  test('Pop-Up', async ({ page }) => {
    await page.goto('http://localhost/login.do');
     await page.waitForTimeout(4000);
    
     //Enter The UserName
    await page.locator('#username').fill("admin")

    //Enter The Password
    await page.locator("//input[@name='pwd']").fill("manager")

//Click on the CheckBox
await page.locator("#keepLoggedInCheckBoxContainer").click()

//Click on the LoginButton
await page.locator("#loginButton").click()
await page.waitForTimeout(4000);


//Click on Calendar Pop-Up
await page.locator("#ext-gen23").click()
await page.waitForTimeout(1000);

await page.locator("//span[text()='14']").click()
await page.waitForTimeout(1000);

await page.locator("#logoutLink").click()

    await page.waitForTimeout(5000);
    
  });
