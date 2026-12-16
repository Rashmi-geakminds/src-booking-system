const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('http://localhost:3000/');
  await page.getByTestId('username-input').click();
  await page.getByTestId('username-input').fill('bob');
  await page.getByTestId('password-input').click();
  await page.getByTestId('password-input').fill('bob');
  await page.getByTestId('sign-in-btn').click();
  await page.getByTestId('reserve-btn').click();
  await page.getByTestId('release-booking-106').click();
  await page.getByTestId('space-select').selectOption('4');
  await page.getByTestId('date-input').fill('2026-12-25');
  await page.getByTestId('start-hour-select').selectOption('14');
  await page.getByTestId('end-hour-select').selectOption('16');
  await page.getByTestId('notes-input').click();
  await page.getByTestId('notes-input').fill('nbns');
  await page.getByTestId('reserve-btn').click();
})();