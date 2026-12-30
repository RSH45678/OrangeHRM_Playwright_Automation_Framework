import {test,expect} from '../fixtures/MyFixtures'
import { AllureUtils } from '../utilities/allure-utils'

test.describe('OrangeHRM — Directory Module', () => {

    test.beforeEach(async ({ directorypage }) => {
        await directorypage.navigateToDirectory();
    })

    test('TC_DIR_001: Verify Directory page loads and displays employee cards', async ({ directorypage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Directory', 'high', 'TC_DIR_001');

        await expect(directorypage.page).toHaveURL(/\/directory\/viewDirectory/);
        await expect(directorypage.employeeCards.first()).toBeVisible();
        const cardCount = await directorypage.employeeCards.count();
        expect(cardCount).toBeGreaterThan(0);
    });

    test('TC_DIR_002: Verify searching an employee by Employee Name', async ({ directorypage }) => {
    await AllureUtils.addTestMetadata('OrangeHRM', 'Directory', 'high', 'TC_DIR_002');

    const selectedName = await directorypage.searchByEmployeeName('Peter');
    await expect(directorypage.employeeCards.first()).toContainText(selectedName.split(' ')[0]);
    await expect(directorypage.recordCountLabel).toBeVisible();
    });

    test('TC_DIR_003: Verify filtering employees by Job Title and Location', async ({ directorypage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Directory', 'medium', 'TC_DIR_003');

        await directorypage.filterByJobTitleAndLocation('QA Engineer', 'HQ');
        const cardsVisible = await directorypage.employeeCards.first().isVisible({ timeout: 5000 }).catch(() => false);
        const noRecordsVisible = await directorypage.noRecordsToast.isVisible({ timeout: 5000 }).catch(() => false);
        expect(cardsVisible || noRecordsVisible).toBeTruthy();
    });

    test('TC_DIR_004: Verify Reset button clears search filters', async ({ directorypage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Directory', 'medium', 'TC_DIR_004');

        await directorypage.searchByEmployeeName('a');
        await directorypage.resetFilters();

        const cardCountAfterReset = await directorypage.employeeCards.count();
        expect(cardCountAfterReset).toBeGreaterThan(0);
    });

    test('TC_DIR_005: Verify clicking an employee card opens contact details panel', async ({ directorypage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Directory', 'low', 'TC_DIR_005');

        const cardName = await directorypage.openFirstEmployeeCardDetails();
        await expect(directorypage.detailPanel).toBeVisible();
        await expect(directorypage.detailPanelName).toContainText(cardName);
    });
});