import { Page, Locator, expect } from '@playwright/test';
import { logger } from './logutil';

export async function navigateToUrl(page:Page,url:string)
{
    logger.info(`Navigating to URL: ${url}`);
    await page.goto(url, { waitUntil: 'domcontentloaded' })
}
export async function click(locator: Locator, timeout = 10000) 
{
  await locator.waitFor({ state: 'visible', timeout });
  await locator.click();
}
export async function enterText(locator:Locator,text:string,description: string)
{
    logger.info(`Entering '${text}' into: ${description}`);
    await locator.waitFor({ state: 'visible' });
    await locator.fill(text)
}
export async function selectDropdownOption(dropdownLocator: Locator, optionText: string,page:Page) 
{
    logger.info(`Selecting dropdown option: ${optionText}`);
    await dropdownLocator.click();
    await page.getByRole('option', { name: optionText }).first().click();
}
export async function verifyToastMessage(page:Page,expectedText: string) 
{
    const toastMsg = page.locator('.oxd-toast-content');
    await expect(toastMsg).toContainText(expectedText);
    logger.info(`Verified toast message containing: ${expectedText}`);
}
export function getUniqueHolidayDate(offsetDays = 1): string {
  const seed = (Date.now() % 3650) + offsetDays; // ~10-year spread to minimize collisions
  const date = new Date(2027, 0, 1); // Start in a fresh year to avoid demo seed dates
  date.setDate(date.getDate() + seed);

  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}