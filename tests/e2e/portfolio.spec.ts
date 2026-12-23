import { expect, test } from '@playwright/test';

const EMAIL = 'premkannanmscds@gmail.com';

test('homepage hero opens the portfolio', async ({ page }) => {
  await page.goto('/');
  await page.locator('.hero-cta').getByRole('link', { name: 'Portfolio' }).click();
  await expect(page).toHaveURL(/\/portfolio$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('I build AI agents');
  await expect(page).toHaveTitle(/Prem Kannan/);
});

test('contact links are right and private details stay off the page', async ({ page }) => {
  await page.goto('/portfolio');
  await expect(page.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', `mailto:${EMAIL}`);
  const html = await page.content();
  expect(html).not.toMatch(/tel:|\+91|cgpa/i);
  expect(html).not.toMatch(/github\.com\/[^"]*anril/i);
});

test('interview panel opens one answer at a time from the keyboard', async ({ page }) => {
  await page.goto('/portfolio');
  await expect(page.getByText('Scripted example, no AI runs here.')).toBeVisible();
  const open = page.locator('details[name="interview"][open]');
  await expect(open).toHaveCount(1);

  await page.locator('summary', { hasText: 'How good is the speech model?' }).focus();
  await page.keyboard.press('Enter');
  await expect(open).toHaveCount(1);
  await expect(open).toContainText('Word error rate 0.31');
});

test('the other projects are listed behind one control', async ({ page }) => {
  await page.goto('/portfolio');
  const more = page.locator('details', { hasText: 'Show 10 more projects' });
  await expect(more.getByRole('listitem').first()).toBeHidden();
  await more.locator('summary').click();
  await expect(more.getByRole('listitem')).toHaveCount(10);
  await expect(more.getByRole('listitem').first()).toBeVisible();
});

test('nav anchors resolve to sections', async ({ page }) => {
  await page.goto('/portfolio');
  for (const id of ['work', 'papers', 'experience', 'about', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('looks the same in both site themes, without the foundry overlays', async ({ page }) => {
  for (const theme of ['light', 'dark']) {
    await page.goto('/portfolio');
    await page.evaluate((value) => localStorage.setItem('zha-theme', value), theme);
    await page.reload();
    const look = await page.evaluate(() => ({
      theme: document.documentElement.dataset.theme,
      ground: getComputedStyle(document.body).backgroundColor,
      grain: getComputedStyle(document.documentElement, '::after').display,
      vignette: getComputedStyle(document.body, '::after').display,
    }));
    expect(look).toEqual({ theme, ground: 'rgb(16, 36, 29)', grain: 'none', vignette: 'none' });
  }
});

test('no horizontal overflow, and screenshots at key breakpoints', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/portfolio');
    // The page clips sideways overflow, so measure elements. The swipe row is wide on purpose.
    const tooWide = await page.locator('main *, footer *').evaluateAll((elements) =>
      elements
        .filter((el) => !el.closest('svg') && !el.closest('[data-swipe-row]'))
        .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
        .map((el) => el.outerHTML.slice(0, 80)),
    );
    expect(tooWide, `too wide at ${width}px`).toEqual([]);
    const email = await page.getByRole('link', { name: EMAIL }).boundingBox();
    expect(email!.height, `email wraps at ${width}px`).toBeLessThan(60);
    // Pictures load lazily, so bring each one into view before the full-page shot.
    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveJSProperty('complete', true);
      expect(await image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `screenshots/portfolio-${width}.png`, fullPage: true });
  }
});

test('hills stay below the contact links when every question is closed', async ({ page }) => {
  for (const width of [390, 941, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/portfolio');
    await page.locator('details[name="interview"][open] summary').click();
    await expect(page.locator('details[name="interview"][open]')).toHaveCount(0);
    const link = await page.getByRole('link', { name: 'LinkedIn' }).first().boundingBox();
    const hills = await page.getByRole('img', { name: /hills near Coimbatore/ }).boundingBox();
    expect(hills!.y, `hills at ${width}px`).toBeGreaterThan(link!.y + link!.height);
  }
});

test('going back to the homepage lands at the top without a long scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/portfolio');
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  const link = page.locator('footer').getByRole('link', { name: 'The Zha Foundry' });
  await expect(link).toBeInViewport();
  await page.evaluate(() => {
    const seen = new Set<number>();
    Object.assign(window, { seen });
    const sample = () => {
      if (location.pathname === '/') seen.add(Math.round(scrollY));
      requestAnimationFrame(sample);
    };
    sample();
  });
  await link.click();
  await expect(page.locator('.hero-cta')).toBeInViewport();
  await page.waitForTimeout(800);
  const positions = await page.evaluate(() => (window as unknown as { seen: Set<number> }).seen.size);
  expect(await page.evaluate(() => scrollY)).toBe(0);
  expect(positions).toBeLessThan(5);
});
