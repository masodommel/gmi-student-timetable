import { test, expect } from '@playwright/test';
import { readManifest } from './manifest.js';

test('the last chosen class or lecturer reopens without a link', async ({ page }) => {
  const manifest = await readManifest();
  const lecturer = manifest.lecturers.find((item) => item.eventCount)!;
  const selected = manifest.classes.find((item) => item.eventCount)!;
  const reopen = async () => {
    await page.goto('about:blank');
    await page.goto('./');
  };

  await page.goto(`./?lecturer=${lecturer.id}`);
  await expect(page.locator('#mobile-class-name')).toContainText(lecturer.name);
  await reopen();
  await expect(page.locator('#mobile-class-name')).toContainText(lecturer.name);
  await expect(page).toHaveURL(new RegExp(`lecturer=${lecturer.id}`));

  await page.goto(`./?class=${selected.id}`);
  await expect(page.locator('#mobile-class-name')).toContainText(selected.name);
  await reopen();
  await expect(page).toHaveURL(new RegExp(`class=${selected.id}`));
});

test('a remembered lecturer who is no longer listed falls back to the class', async ({ page }) => {
  const selected = (await readManifest()).classes.find((item) => item.eventCount)!;
  await page.addInitScript((id) => {
    localStorage.setItem('gmi-student-lecturer', 'gone');
    localStorage.setItem('gmi-student-class', id);
  }, selected.id);
  await page.goto('./');
  await expect(page).toHaveURL(new RegExp(`class=${selected.id}`));
});
