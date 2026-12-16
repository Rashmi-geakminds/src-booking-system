const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    page.setDefaultTimeout(30000);

    await page.goto('https://www.myntra.com/', { waitUntil: 'domcontentloaded' });
    const search = page.getByRole('textbox', { name: 'Search for products, brands' });
    await search.fill('mobile cover');
    await search.press('Enter');
    await page.waitForURL(/\/mobile-cover/, { timeout: 30000 });

    const categoryFilter = page.locator('.common-checkboxIndicator').first();
    await categoryFilter.waitFor({ state: 'visible' });
    await categoryFilter.click();

    await page.waitForURL(/f=Categories/, { timeout: 30000 });
    const brandFilter = page.locator('.brand-list > li:nth-child(3) > .vertical-filters-label > .common-checkboxIndicator');
    await brandFilter.waitFor({ state: 'visible' });
    await brandFilter.click();

    await page.waitForURL(/Brand%3ACASE%20CREATION/, { timeout: 30000 });
    const popupPromise = page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
    await page.getByRole('link', { name: /CASE CREATION iPhone 14 Plus 3D Cartoon Chocolate Candy Back Case/ }).click();
    const popup = await popupPromise;
    const productPage = popup ?? page;
    await productPage.getByText('ADD TO BAG').click();
    await productPage.getByText('Bag', { exact: true }).click();
    await productPage.getByRole('button', { name: 'APPLY' }).click();
    await productPage.locator('#applyCoupon').click();
    await productPage.getByRole('button', { name: 'PLACE ORDER' }).click();
  } finally {
    await browser.close();
  }
})();