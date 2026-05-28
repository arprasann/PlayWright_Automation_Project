import { test, expect } from '@playwright/test';

// Test for Frame 1
test('Frame 5: Fill and assert input field', async ({ page }) => 
    {
   await page.waitForTimeout(5000)  
   await page.goto('https://ui.vision/demo/webtest/frames/');

   const frame5 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_5.html' });

  if (frame5) {
    await frame5.locator('input[name="mytext5"]').fill('playwright');
    await expect(frame5.locator('input[name="mytext5"]')).toHaveValue('playwright');
    await frame5.locator('a[href="https://a9t9.com"]').click();
  // Give time for content to load
    const logo = frame5.locator('img.responsive-img').first();
    await expect(logo).toBeVisible();
  } else {
    console.error("Frame 5 not found.");
  }
  await page.waitForTimeout(5000)
});