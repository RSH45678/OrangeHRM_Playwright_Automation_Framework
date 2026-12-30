import { Page, test } from '@playwright/test';
import * as allure from 'allure-js-commons';

export class AllureUtils {
  static async attachScreenshot(page: Page, name: string = 'Screenshot') {
    const screenshot = await page.screenshot({ fullPage: true });
    await test.info().attach(name, {
      body: screenshot,
      contentType: 'image/png',
    });
  }

  static async addTestMetadata(epic: string, feature: string, severity: string, testCaseId: string) {
    await allure.epic(epic);
    await allure.feature(feature);
    await allure.severity(severity);
    await allure.tag(testCaseId);
  }
}
