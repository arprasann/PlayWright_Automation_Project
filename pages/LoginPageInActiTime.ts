import { Page, Locator } from '@playwright/test';

export class LoginPageInActiTime 
{
 readonly page: Page;
 readonly usernameTB: Locator;
 readonly passwordTB: Locator;
 readonly checkBox: Locator;
 readonly loginButton: Locator;


 constructor(page: Page) 
 {
 this.page = page;
 this.usernameTB = page.locator('#username');
 this.passwordTB = page.locator("//input[@name='pwd']");
 this.checkBox = page.locator("#keepLoggedInCheckBox")
 this.loginButton = page.locator('#loginButton');
 }

 async goto() {
 await this.page.goto('http://localhost/login.do');
 }

 async waitforsometime()
 {
    this.page.waitForTimeout(3000)
 }


 async  enterUserName(un : string)
 {
    await this.usernameTB.fill(un)
 }

 async  enterPassword(pw : string)
 {
    await this.passwordTB.fill(pw)
 }

 async  clickonCheckBox()
 {
    await this.checkBox.click()
}

async  clickonLoginButton()
 {
    await this.loginButton.click()
}



}
