import { test,expect } from '@playwright/test'


test("Amazon app title",async ({page})=>
{
    await page.goto("https://www.amazon.in/");

     let title:string = await page.title();
    console.log("Title=",title);

    await expect(page).toHaveTitle("actiTIME - Login")

})
