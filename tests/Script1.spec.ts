import { test,expect } from '@playwright/test'

test("ActiTime Current URL",async ({page})=>
{
    await page.goto("http://localhost/login.do");

     let url:string = await page.url();
    console.log("URL=",url);

    await expect(page).toHaveURL("http://localhost/login.do")

})
