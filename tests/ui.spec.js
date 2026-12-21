import { expect, test } from '@playwright/test';

test('full 5-screen reflection flow, persistence, and reset', async ({ page }) => {
  const consoleErrors = [];
  const pageErrors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', err => pageErrors.push(err.message));

  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  // 1. Start screen
  await expect(page.locator('.screen.active')).toHaveId('screen-start');
  await expect(page.locator('.disclaimer-pill')).toContainText(/not medical advice/i);
  const frameBox = await page.locator('.phone-frame').boundingBox();
  expect(frameBox.width).toBeGreaterThan(200);
  expect(frameBox.width).toBeLessThanOrEqual(420);

  // 2. Enter -> Daily Check-in
  await page.locator('#screen-start').getByRole('button', { name: 'Enter' }).click();
  await expect(page.locator('.screen.active')).toHaveId('screen-checkin');

  await page.locator('#sample-chips').getByRole('button', { name: /Stuck & can't start homework/i }).click();
  await expect(page.locator('#feeling-input')).toHaveValue(/homework/i);

  // 3. Done -> Matched Reading
  await page.locator('#screen-checkin').getByRole('button', { name: 'Done' }).click();
  await expect(page.locator('.screen.active')).toHaveId('screen-articles');
  const cards = page.locator('#matched-articles-list .article-card');
  await expect(cards).toHaveCount(3);
  await expect(cards.first().locator('.tag')).toHaveText('Overwhelm');

  // Relate & Save
  await cards.first().getByRole('button', { name: 'Relate' }).click();
  await cards.first().getByRole('button', { name: 'Save' }).click();
  await expect(cards.first()).toContainText('Related');
  await expect(cards.first()).toContainText('Saved');

  // Read modal open & close
  await cards.first().getByRole('button', { name: 'Read' }).click();
  await expect(page.locator('#article-modal')).toHaveClass(/open/);
  await expect(page.locator('#modal-title')).toContainText(/simple/i);
  await page.locator('#article-modal .modal-header button').click();
  await expect(page.locator('#article-modal')).not.toHaveClass(/open/);

  // Clarification drawer re-matching
  await page.locator('#screen-articles').getByRole('button', { name: /I want to add more/i }).click();
  await expect(page.locator('#clarify-drawer')).toHaveClass(/open/);
  await page
    .locator('#clarify-input')
    .fill('Actually it is mostly my phone scrolling notification app screen numb empty drained social media tiktok instagram comparison');
  await page.locator('#clarify-drawer').getByRole('button', { name: 'Update matches' }).click();
  await expect(page.locator('#clarify-drawer')).not.toHaveClass(/open/);
  await expect(cards.first().locator('.tag')).toHaveText('Digital Stress');

  // 4. This is me -> Psychological Reasoning
  await page.locator('#screen-articles').getByRole('button', { name: 'This is me' }).click();
  await expect(page.locator('.screen.active')).toHaveId('screen-detail');
  await expect(page.locator('#detail-content .naming-title')).toHaveText('Digital Stress');
  await expect(page.locator('#detail-content .stats-note')).toContainText(/placeholder/i);

  // Highlight an action & save interaction
  await page.locator('#action-row-1').getByRole('button', { name: 'Highlight' }).click();
  await expect(page.locator('#action-row-1')).toHaveClass(/highlighted/);
  await page.locator('#screen-detail').getByRole('button', { name: 'Save to Journal' }).click();

  // 5. Archive -> Memories & Articles tabs
  await page.locator('#screen-detail').getByRole('button', { name: /View History & Highlights/i }).click();
  await expect(page.locator('.screen.active')).toHaveId('screen-archive');
  await expect(page.locator('#archive-interactions-list .memory-entry')).toHaveCount(2);
  await expect(page.locator('#archive-highlights-list .highlight-chip-card')).toHaveCount(2);

  await page.locator('#tab-btn-articles').click();
  await page.locator('#topic-filters').getByRole('button', { name: 'Overwhelm' }).click();
  await expect(page.locator('#archive-articles-list .article-card')).toHaveCount(1);

  await page.locator('#topic-filters').getByRole('button', { name: 'Circadian' }).click();
  await expect(page.locator('#archive-articles-list .empty-state')).toContainText('No saved articles');

  await page.locator('#topic-filters').getByRole('button', { name: 'Overwhelm' }).click();
  await page.locator('#archive-articles-list .article-card').getByRole('button', { name: 'Notes' }).click();
  await page.locator('#note-input-task-paralysis').fill('Start with a 2-minute step');
  await page.locator('#archive-articles-list .article-card').getByRole('button', { name: 'Save note' }).click();

  // 6. Reload confirms localStorage persistence
  await page.reload();
  await page.locator('#screen-start').getByRole('button', { name: 'Open Saved Archive' }).click();
  await page.locator('#topic-filters').getByRole('button', { name: 'Overwhelm' }).click();
  await page.locator('#archive-articles-list .article-card').getByRole('button', { name: 'Notes' }).click();
  await expect(page.locator('#note-input-task-paralysis')).toHaveValue('Start with a 2-minute step');

  // 7. Reset demo data restores seed state
  await page.locator('.desk-footer').getByRole('button', { name: 'Reset demo data' }).click();
  await page.waitForLoadState('load');
  await page.locator('#screen-start').getByRole('button', { name: 'Open Saved Archive' }).click();
  await page.locator('#tab-btn-memories').click();
  await expect(page.locator('#archive-interactions-list .memory-entry')).toHaveCount(1);

  // 8. No runtime JS or console errors
  expect(pageErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
});
