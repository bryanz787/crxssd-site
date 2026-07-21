import { test, expect } from '@playwright/test'

test('landing exposes real, indexable brand text', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText(/crxssd/i)
  await expect(page.getByText(/underground events/i)).toBeVisible()
  // poster present for LCP (decorative alt="")
  await expect(page.locator('img[src*="crxssd_chrome"], img[srcset*="crxssd_chrome"]')).toHaveCount(1)
})

test('hero canvas mounts without console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  await expect(page.locator('canvas')).toBeVisible({ timeout: 15_000 })
  await page.waitForTimeout(1500) // let the model load + first frames run
  expect(errors, errors.join('\n')).toEqual([])
})
