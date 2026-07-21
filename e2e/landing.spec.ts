import { test, expect } from '@playwright/test'

test('landing exposes real, indexable brand text', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText(/crxssd/i)
  await expect(page.getByText(/underground events/i)).toBeVisible()
  // poster present for LCP (decorative alt="")
  await expect(page.locator('img[src*="crxssd_chrome"], img[srcset*="crxssd_chrome"]')).toHaveCount(1)
})
