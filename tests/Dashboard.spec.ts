import {test,expect} from '../fixtures/MyFixtures'
import { AllureUtils } from '../utilities/allure-utils'
import * as CommonMethods from '../utilities/CommonMethods'

test.describe('OrangeHRM Dashboard Module Tests',()=>{

    test.beforeEach(async ({dashboardpage})=>{
    await dashboardpage.gotoDashboard()
    })

    test('TC_DSH_001: Verify Dashboard loads automatically after successful login', async ({ dashboardpage }) => {
    await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'Critical', 'TC_DSH_001');
    await dashboardpage.verifyDashboardLoaded();
    });

    test('TC_DSH_002: Verify Time at Work widget displays punch-in/out status and weekly hours', async ({ dashboardpage }) => {
    await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'High', 'TC_DSH_002');
    await dashboardpage.verifyTimeAtWorkWidget();
    });

    test('TC_DSH_003: Verify stopwatch/punch icon navigation from Time at Work widget', async ({page,dashboardpage }) => {
    await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'Medium', 'TC_DSH_003');
    await dashboardpage.clickTimeAtWorkStopwatchIcon();
    await expect(page).toHaveURL(/.*attendance\/(punchIn|punchOut)/);
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toHaveText('Attendance')
    });

    test('TC_DSH_004: Verify My Actions widget displays pending tasks and accurate counts', async ({ dashboardpage }) => {
    await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'High', 'TC_DSH_004');
    await dashboardpage.verifyMyActionsWidget();
    });

    test('TC_DSH_005: Verify clicking an item in My Actions redirects to the respective approval screen', async ({ page,dashboardpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'High', 'TC_DSH_005');
        await expect(dashboardpage.myActionsWidget).toBeVisible({ timeout: 10000 });

        if (await dashboardpage.candidatetoInterview.isVisible()) 
        {
            await dashboardpage.clickCandidatetoInterview();
            await expect(page).toHaveURL(/.*recruitment\/viewCandidates\?statusId=4/, { timeout: 15000 });
            await expect(page.getByRole('heading', { name: /Recruitment/i })).toBeVisible({ timeout: 10000 });
        } 
        else 
        {
            await dashboardpage.clickPendingSelfReview();
            await expect(page).toHaveURL(/.*performance\/(myPerformanceReview|reviewList)/i, { timeout: 15000 });
            await expect(page.getByRole('heading', { name: /Performance/i })).toBeVisible({ timeout: 10000 });
        }
    });

    test('TC_DSH_006: Verify all Quick Launch shortcut icons and navigation', async ({ page,dashboardpage }) => {
    await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'High', 'TC_DSH_006');
    const shortcuts = [
        { name: 'Assign Leave', url: /.*leave\/assignLeave/i },
        { name: 'Leave List', url: /.*leave\/viewLeaveList/i },
        { name: 'Timesheets', url: /.*time\/viewEmployeeTimesheet/i },
        { name: 'Apply Leave', url: /.*leave\/applyLeave/i },
        { name: 'My Leave', url: /.*leave\/viewMyLeaveList/i },
        { name: 'My Timesheet', url: /.*time\/viewMyTimesheet/i },
        ];

        for (const shortcut of shortcuts) 
        {
            await dashboardpage.clickQuickLaunchShortcut(shortcut.name);
            await expect(page).toHaveURL(shortcut.url);
            await dashboardpage.gotoDashboard();
        }
    });

    test('TC_DSH_007: Verify Buzz Latest Posts widget displays recent company posts', async ({ page,dashboardpage }) => {
    await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'Medium', 'TC_DSH_007');
    const hasPosts=await dashboardpage.verifyBuzzLatestPostsWidget();
    test.skip(!hasPosts, 'No Buzz posts currently exist on the site');

    await dashboardpage.openBuzzFeedFromWidget();
    //Without the i flag (/.*buzz\/viewBuzz/), the match is strictly case-sensitive and would fail if any letter's casing differed.
    await expect(page).toHaveURL(/.*buzz\/viewBuzz/i, { timeout: 10000 });
    });

    test('TC_DSH_008: Verify Employees on Leave Today widget displays approved leaves for current date',async ({ page,dashboardpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'High', 'TC_DSH_008');
        await dashboardpage.verifyEmployeesOnLeaveTodayWidget();
    })

    test('TC_DSH_009: Verify gear icon configuration in Employees on Leave Today widget',async ({ page,dashboardpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'Low', 'TC_DSH_009');
        await dashboardpage.configureEmployeesOnLeaveWidget();
    })

    test('TC_DSH_010: Verify Employee Distribution by Sub Unit pie chart accuracy', async ({ dashboardpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'medium', 'TC_DSH_010');
        await dashboardpage.verifySubUnitPieChartWidget();
    })

    test('TC_DSH_011: Verify Employee Distribution by Location pie chart accuracy', async ({ dashboardpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'medium', 'TC_DSH_011');
        await dashboardpage.verifyLocationPieChartWidget();
    })

    test('TC_DSH_012: Verify left navigation sidebar collapse/expand and search filter', async ({ dashboardpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'medium', 'TC_DSH_012');
        await dashboardpage.verifySidebarSearchAndToggle('Leave');
    })

    test.describe('Dashboard RBAC - ESS User', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('TC_DSH_013: Verify Dashboard widget visibility for ESS user vs Admin user', async ({page,loginpage,dashboardpage}) => {
        test.setTimeout(120000);
        await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'high', 'TC_DSH_013');
        await loginpage.gotoUrl();
        await loginpage.login(process.env.ESS_USERNAME!, process.env.ESS_PASSWORD!);

                if (await loginpage.errorMessage.isVisible({ timeout: 3000 }).catch(() => false)) {
            const errorText = (await loginpage.errorMessage.innerText()).trim();
            if (!/invalid credentials/i.test(errorText)) {
                throw new Error(`Unexpected login error: ${errorText}`);
            }

            const created = await loginpage.createEssUser();
            expect(created, 'Failed to create ESS user').toBeTruthy();

            await page.context().clearCookies();
            await page.evaluate(() => {
                localStorage.clear();
                sessionStorage.clear();
            });
            await loginpage.gotoUrl();
            await loginpage.login(process.env.ESS_USERNAME!, process.env.ESS_PASSWORD!);

            // Fail immediately with the actual reason instead of waiting 15s for URL change
            if (await loginpage.errorMessage.isVisible({ timeout: 3000 }).catch(() => false)) {
                const retryError = (await loginpage.errorMessage.innerText()).trim();
                throw new Error(`ESS login failed after provisioning: ${retryError}`);
            }
        }

        await expect(page).toHaveURL(/\/dashboard\/index/, { timeout: 15000 });
        await dashboardpage.verifyEssDashboardWidgets();
            });
    });
    test('TC_DSH_014: Verify Top-Right User Dropdown (About, Support, Change Password, Logout)', async ({ dashboardpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Dashboard', 'medium', 'TC_DSH_014');
        await dashboardpage.verifyUserDropdownMenu();
    })

})