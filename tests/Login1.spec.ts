
import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

test('Login with valid credentials', async ({ page }) => {
 const loginPage = new LoginPage(page);
 await loginPage.goto();
 await loginPage.login('prasanna123' , 'securePassword');

 await expect(page).toHaveURL('https://example.com/dashboard');
});
