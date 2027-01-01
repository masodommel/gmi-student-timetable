import { test, expect } from '@playwright/test';
import { openSettings } from './qa-helpers.js';

test('the manifest and its icons are served', async ({ page, request }) => {
  await page.goto('./');
  const href = await page.locator('link[rel="manifest"]').getAttribute('href');
  const manifest = await (await request.get(href!)).json();
  expect(manifest.display).toBe('standalone');
  const touchIcon = await page.locator('link[rel="apple-touch-icon"]').getAttribute('href');
  for (const src of [touchIcon!, ...manifest.icons.map((item: { src: string }) => item.src)])
    expect((await request.get(src)).headers()['content-type'], src).toBe('image/png');
});

test('install steps match the device and return focus to settings', async ({ browser, baseURL }) => {
  for (const [userAgent, step] of [
    ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari/604.1', 'Add to Home Screen'],
    ['Mozilla/5.0 (Linux; Android 15) Chrome/150.0 Mobile Safari/537.36', 'Install and create shortcut'],
    ['Mozilla/5.0 (X11; Linux x86_64) Chrome/150.0 Safari/537.36', 'address bar'],
  ]) {
    const context = await browser.newContext({ userAgent, baseURL });
    const page = await context.newPage();
    await page.goto('./');
    await openSettings(page, 'Install app');
    await expect(page.locator('#install-steps li > span').filter({ hasText: step })).toHaveCount(1);
    const picture = page.locator('.install-picture').first();
    const colours = new Set<string>();
    for (const theme of ['light', 'dark']) {
      await page.evaluate((value) => (document.documentElement.dataset.theme = value), theme);
      colours.add(await picture.evaluate((item) => getComputedStyle(item).backgroundColor));
    }
    expect(colours.size).toBe(2);
    await page.keyboard.press('Escape');
    await expect(page.locator('#settings-button')).toBeFocused();
    await context.close();
  }
});

test('an available browser prompt is used instead of the steps', async ({ page }) => {
  await page.goto('./');
  await page.evaluate(() => {
    const event = new Event('beforeinstallprompt', { cancelable: true });
    Object.assign(event, { prompt: async () => document.body.setAttribute('data-prompted', '') });
    window.dispatchEvent(event);
  });
  await openSettings(page, 'Install app');
  await expect(page.locator('body')).toHaveAttribute('data-prompted', '');
  await expect(page.locator('#install-dialog')).toBeHidden();
  await page.evaluate(() => window.dispatchEvent(new Event('appinstalled')));
  await page.locator('#settings-button').click();
  await expect(page.locator('#install-button')).toBeHidden();
});

test('the pictures animate, pause, stop on close and respect reduced motion', async ({ browser, baseURL }) => {
  const userAgent = 'Mozilla/5.0 (Linux; Android 15) Chrome/150.0 Mobile Safari/537.36';
  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    const context = await browser.newContext({ userAgent, baseURL, reducedMotion });
    const page = await context.newPage();
    await page.goto('./');
    await openSettings(page, 'Install app');
    const steps = page.locator('#install-steps');
    const pause = page.locator('#install-pause');
    if (reducedMotion === 'reduce') {
      await expect(pause).toBeHidden();
      await expect(steps).not.toHaveAttribute('data-phase');
    } else {
      await expect(steps).toHaveAttribute('data-phase', '4');
      await pause.click();
      await expect(pause).toHaveText('Play animation');
      await expect(steps).not.toHaveAttribute('data-phase');
      await pause.click();
      await expect(steps).toHaveAttribute('data-phase', '1');
      await pause.click();
      expect(await page.locator('.ui-scrolled').evaluate((item) => item.getAnimations().length)).toBe(0);
      await pause.click();
      await expect(steps).toHaveAttribute('data-phase');
      await page.keyboard.press('Escape');
      await expect(steps).not.toHaveAttribute('data-phase');
    }
    await context.close();
  }
});
