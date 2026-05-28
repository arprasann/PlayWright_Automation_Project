import { test,expect } from '@playwright/test'


test("ActiTime app title",async ({page})=>
{
    await page.goto("http://localhost/login.do");

     let title:string = await page.title();
    console.log("Title=",title);

    await expect(page).toHaveTitle("actiTIME - Login")

})
