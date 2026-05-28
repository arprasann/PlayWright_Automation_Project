
import { test, expect } from '@playwright/test';

import { LoginPageInActiTime } from '../pages/LoginPageInActiTime';
import { HomePage } from '../pages/HomePageInActiTime';
import { ReportsDownload} from '../pages/ReportsInActiTime';

test('Validate Report Downloads in Excel', async ({ page }) => {
 const loginPage = new LoginPageInActiTime(page);

 const homePage = new HomePage(page);

 const reports = new ReportsDownload(page);


 await loginPage.goto();
 await loginPage.waitforsometime()
 await loginPage.enterUserName("admin")
 await loginPage.enterPassword("manager")
 await loginPage.clickonCheckBox()
 await loginPage.clickonLoginButton()

 await reports.clickonReports()
 await reports.clickonNewReports()
 await reports.clickonConfigureReports()
 await reports.clickonGenerateHTMLReports()
 await reports.clickonExportToCSV()

 await homePage.clickonLogoutButton()
 
//  await page.waitForTimeout(2000)

});
