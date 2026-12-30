import {Page,Locator,expect} from '@playwright/test'
import * as CommonMethods from '../utilities/CommonMethods'
import { logger } from '../utilities/logutil'

export class DashboardPage
{
    readonly page:Page
    readonly dashboardHeader:Locator
    readonly dashboardWidgets:Locator
    readonly timeAtWorkWidget:Locator
    readonly timeAtWorkStatus:Locator
    readonly timeAtWorkTodayDuration:Locator
    readonly timeAtWorkWeeklyChart:Locator
    readonly stopwatchIcon:Locator
    readonly myActionsWidget:Locator
    readonly myActionsItems: Locator;
    readonly candidatetoInterview: Locator;
    readonly pendingSelfReview:Locator
    readonly quickLaunchWidget:Locator
    readonly buzzLatestPostsWidget:Locator
    readonly buzzPosts: Locator;
    readonly employeesOnLeaveWidget:Locator
    readonly empOnLeaveItems: Locator;
    readonly noEmpOnLeaveMessage: Locator;
    readonly employeesOnLeaveGearIcon:Locator
    readonly configurationModal:Locator
    readonly accessibleEmployeesSwitch: Locator;
    readonly leaveConfigSaveButton: Locator;
    readonly subUnitChartWidget:Locator
    readonly subUnitCanvas: Locator;
    readonly subUnitLegendItems: Locator;
    readonly locationChartWidget:Locator
    readonly locationCanvas: Locator;
    readonly locationLegendItems: Locator;
    readonly sidebar: Locator;
    readonly sidebarSearchInput:Locator
    readonly sidebarToggleIcon:Locator
    readonly sidebarMenuItems:Locator
    readonly userDropdown:Locator
    readonly aboutMenuItem: Locator;
    readonly supportMenuItem: Locator;
    readonly changePasswordMenuItem: Locator;
    readonly logoutMenuItem: Locator;
    readonly aboutDialog:Locator
    readonly aboutCloseButton: Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.dashboardHeader=page.locator('.oxd-topbar-header-breadcrumb-module')
        this.timeAtWorkWidget = page.locator('.oxd-sheet.orangehrm-dashboard-widget').filter({ hasText: 'Time at Work' });
        this.timeAtWorkStatus = this.timeAtWorkWidget.locator('.orangehrm-attendance-card-state');
        this.timeAtWorkTodayDuration = this.timeAtWorkWidget.locator('span.orangehrm-attendance-card-fulltime');
        this.timeAtWorkWeeklyChart =page.locator('.emp-attendance-chart');
        this.stopwatchIcon=this.timeAtWorkWidget.locator('button')
        this.myActionsWidget=page.locator('.oxd-sheet.orangehrm-dashboard-widget').filter({hasText:'My Actions'});
        this.myActionsItems=this.myActionsWidget.locator('.orangehrm-todo-list-item');
        this.candidatetoInterview=this.myActionsWidget.locator('.orangehrm-todo-list-item').filter({ hasText: /Candidate to Interview/i });
        this.pendingSelfReview=this.myActionsWidget.locator('.orangehrm-todo-list-item').filter({ hasText: /Pending Self Review/i });
        this.quickLaunchWidget=page.locator('.oxd-sheet.orangehrm-dashboard-widget').filter({ hasText: 'Quick Launch' });
        this.buzzLatestPostsWidget=page.locator('.oxd-sheet.orangehrm-dashboard-widget').filter({ hasText: 'Buzz Latest Posts' });
        this.buzzPosts = this.buzzLatestPostsWidget.locator('.orangehrm-buzz-widget-card');
        this.employeesOnLeaveWidget=page.locator('.oxd-sheet.orangehrm-dashboard-widget').filter({hasText:'Employees on Leave Today'})
        this.empOnLeaveItems = this.employeesOnLeaveWidget.locator('.orangehrm-leave-card');
        this.noEmpOnLeaveMessage = this.employeesOnLeaveWidget.getByText('No Employees are on Leave Today');
        this.employeesOnLeaveGearIcon=this.employeesOnLeaveWidget.locator('.oxd-icon.bi-gear-fill');
        this.configurationModal=page.getByRole('dialog');
        this.accessibleEmployeesSwitch=this.configurationModal.locator('.oxd-switch-input')
        this.leaveConfigSaveButton=this.configurationModal.getByRole('button', { name: 'Save' })
        this.subUnitChartWidget=page.locator('.oxd-sheet.orangehrm-dashboard-widget').filter({hasText:'Employee Distribution by Sub Unit'})
        this.subUnitCanvas = this.subUnitChartWidget.locator('canvas');
        this.subUnitLegendItems = this.subUnitChartWidget.locator('.oxd-chart-legend li');
        this.locationChartWidget=page.locator('.oxd-sheet.orangehrm-dashboard-widget').filter({hasText:'Employee Distribution by Location'})
        this.locationCanvas = this.locationChartWidget.locator('canvas');
        this.locationLegendItems = this.locationChartWidget.locator('.oxd-chart-legend li');
        this.sidebar=page.locator('aside.oxd-sidepanel');
        this.sidebarSearchInput=page.locator('input[placeholder="Search"]')
        this.sidebarToggleIcon=page.locator('button.oxd-main-menu-button')
        this.sidebarMenuItems=page.locator('.oxd-main-menu-item')
        this.userDropdown=page.locator('.oxd-userdropdown-tab')
        this.aboutMenuItem = page.getByRole('menuitem', { name: 'About' });
        this.supportMenuItem = page.getByRole('menuitem', { name: 'Support' });
        this.changePasswordMenuItem = page.getByRole('menuitem', { name: 'Change Password' });
        this.logoutMenuItem = page.getByRole('menuitem', { name: 'Logout' });    
        this.aboutDialog=page.getByRole('dialog');
        this.aboutCloseButton = this.aboutDialog.locator('.oxd-dialog-close-button')
        this.dashboardWidgets = page.locator('.orangehrm-dashboard-widget');
    }

    async gotoDashboard()
    {
        logger.info('Navigating to OrangeHRM Dashboard');
        await this.page.goto('/web/index.php/dashboard/index')
    }
    async verifyDashboardLoaded() 
    {
        await expect(this.page).toHaveURL(/.*dashboard\/index/);
        await expect(this.dashboardHeader).toBeVisible();
        await expect(this.dashboardWidgets.first()).toBeVisible({ timeout: 10000 });
        logger.info('Verified Dashboard heading and widgets are visible');
    }
    async verifyTimeAtWorkWidget() 
    {
        await expect(this.timeAtWorkWidget).toBeVisible({ timeout: 10000 });
        await expect(this.timeAtWorkStatus).toContainText(/Punched (In|Out)/i)
        await expect(this.timeAtWorkTodayDuration).toContainText(/\d+h\s+\d+m\s+Today/i);
        await expect(this.timeAtWorkWeeklyChart).toBeVisible();
        logger.info('Verified Time at Work widget: punch status, today duration, and weekly bar chart');
    }
    async clickTimeAtWorkStopwatchIcon() 
    {
        await expect(this.timeAtWorkWidget).toBeVisible({ timeout: 10000 });
        await expect(this.stopwatchIcon).toBeVisible({ timeout: 10000 });
        logger.info('Clicking stopwatch/punch icon in Time at Work widget');
        await this.stopwatchIcon.click()
    }
    async verifyMyActionsWidget() 
    {
        await expect(this.myActionsWidget).toBeVisible({ timeout: 10000 });
        // Wait for at least one item inside the widget to appear
        await expect(this.myActionsItems.first()).toBeVisible({ timeout: 10000 });
        const items = await this.myActionsItems.all();
        expect(items.length).toBeGreaterThan(0);
        // 3. Loop through each item one by one
        for (const item of items) 
            {
                await expect(item).toBeVisible();
                // Check format looks like "(1) Pending Self Review"
                //\d means any digit (0 through 9). With + right after it (\d+), it means one or more digits (like 1, 2, or 12).
                //\s means any whitespace character—most commonly a space, it matches the space right after (1) before Pending Self Review.            
                await expect(item).toContainText(/\(\d+\)\s+.+/);
                // Get the text, e.g., "(1) Pending Self Review"
                const text = (await item.innerText()).trim();

                // Pull out the number between "(" and ")"
                const numberText = text.split(')')[0].replace('(', '');
                const count = Number(numberText);
                expect(count).toBeGreaterThan(0);
            }
    }
    async clickCandidatetoInterview() 
    {
        await expect(this.myActionsWidget).toBeVisible({ timeout: 10000 });
        await expect(this.candidatetoInterview).toBeVisible({ timeout: 10000 });
        logger.info('Clicking Candidate to Interview item in My Actions widget');
        await this.candidatetoInterview.click();
    }
    async clickPendingSelfReview() 
    {
        await expect(this.myActionsWidget).toBeVisible({ timeout: 10000 });
        await expect(this.pendingSelfReview).toBeVisible({ timeout: 10000 });
        logger.info('Clicking Pending Self Review item in My Actions widget');
        await this.pendingSelfReview.click();
    }

    // async clickAvailableMyAction(): Promise<'candidateToInterview' | 'pendingSelfReview'>
    // {
    //     await expect(this.myActionsWidget).toBeVisible({ timeout: 10000 });
    //     if (await this.candidatetoInterview.isVisible()) 
    //     {
    //         await this.candidatetoInterview.click();
    //         return 'candidateToInterview';
    //     }
    //     await expect(this.pendingSelfReview).toBeVisible({ timeout: 10000 });
    //     logger.info('Candidate to Interview not visible; clicking Pending Self Review item');
    //     await this.pendingSelfReview.click();
    //     return 'pendingSelfReview';
    // }
    async clickQuickLaunchShortcut(name: string) 
    {
        await expect(this.quickLaunchWidget).toBeVisible({ timeout: 10000 });
        const shortcutBtn = this.quickLaunchWidget.locator(`button[title="${name}"]`);
        await expect(shortcutBtn).toBeVisible({ timeout: 10000 });
        logger.info(`Clicking Quick Launch shortcut: ${name}`);
        await shortcutBtn.click();
    }
    async verifyBuzzLatestPostsWidget() 
    {
        await expect(this.buzzLatestPostsWidget).toBeVisible({ timeout: 10000 });

        //When there are no any posts
        const noPostsMessage = this.buzzLatestPostsWidget.getByText('No Posts Added');
        await expect(this.buzzPosts.first().or(noPostsMessage)).toBeVisible({ timeout: 10000 });
        if (await noPostsMessage.isVisible()) 
            {
                logger.info('No Buzz posts currently exist on the site ("No Posts Added")');
                return false;
            }
        const postCount = await this.buzzPosts.count();
        expect(postCount).toBeGreaterThan(0);
        //Verify author name, timestamp, post text, and images.
        for (let i = 0; i < postCount; i++) 
            {
                const post = this.buzzPosts.nth(i);
                await expect(post).toBeVisible();

                const author = post.locator('.orangehrm-buzz-widget-header-emp');
                const timestamp = post.locator('.orangehrm-buzz-widget-header-time');
                const postText = post.locator('.orangehrm-buzz-widget-body');
                const postImage = post.locator('.orangehrm-buzz-profile-image');
                await expect(author).toBeVisible();
                await expect(timestamp).toBeVisible();
                await expect(postText).toBeVisible();
                await expect(postImage).toBeVisible();
            }
        return true;
    }

    async openBuzzFeedFromWidget() 
    {
        const firstPostHeader = this.buzzPosts.first().locator('.orangehrm-buzz-widget-header');
        await expect(firstPostHeader).toBeVisible({ timeout: 10000 });
        logger.info('Clicking first Buzz post header to open Buzz feed');
        await firstPostHeader.click();
    }

    async verifyEmployeesOnLeaveTodayWidget() 
    {
        await expect(this.employeesOnLeaveWidget).toBeVisible({ timeout: 10000 });
        await expect(this.empOnLeaveItems.first().or(this.noEmpOnLeaveMessage)).toBeVisible({ timeout: 10000 });
        if (await this.noEmpOnLeaveMessage.isVisible()) 
            {
            await expect(this.noEmpOnLeaveMessage).toBeVisible();
            logger.info('Verified "No Employees are on Leave Today"');
            return;
            }

        const count = await this.empOnLeaveItems.count();
        expect(count).toBeGreaterThan(0);

        for (let i = 0; i < count; i++) 
            {
                const card = this.empOnLeaveItems.nth(i);
                await expect(card).toBeVisible();

                const empName = card.locator('.orangehrm-leave-card-emp-name');
                const empPhoto = card.locator('img');
                const leaveType = card.locator('.orangehrm-leave-card-leave-details');

                await expect(empName).toBeVisible();
                await expect(empPhoto).toBeVisible();
                await expect(leaveType).toBeVisible();
            }
    }

    async configureEmployeesOnLeaveWidget()
    {
        await expect(this.employeesOnLeaveGearIcon).toBeVisible({ timeout: 10000 });
        await this.employeesOnLeaveGearIcon.click();
        await expect(this.configurationModal).toBeVisible({ timeout: 10000 });
        await expect(this.accessibleEmployeesSwitch).toBeVisible({ timeout: 10000 });
        await this.accessibleEmployeesSwitch.click();
        await this.leaveConfigSaveButton.click()
        await expect(this.configurationModal).toBeHidden({ timeout: 10000 });
        await expect(this.empOnLeaveItems.first().or(this.noEmpOnLeaveMessage)).toBeVisible({ timeout: 10000 });
    }

    async verifySubUnitPieChartWidget() 
    {
        await expect(this.subUnitChartWidget).toBeVisible({ timeout: 10000 });
        await expect(this.subUnitCanvas).toBeVisible({ timeout: 10000 });
        const legendCount = await this.subUnitLegendItems.count();
        expect(legendCount).toBeGreaterThan(0);
        await this.subUnitCanvas.hover();
        const firstLegend = this.subUnitLegendItems.first();
        await expect(firstLegend).toBeVisible();
        await firstLegend.click();
        await firstLegend.click();
    }

    async verifyLocationPieChartWidget() 
    {
        await expect(this.locationChartWidget).toBeVisible({ timeout: 10000 });
        await expect(this.locationCanvas).toBeVisible({ timeout: 10000 });
        const legendCount = await this.locationLegendItems.count();
        expect(legendCount).toBeGreaterThan(0);
        await this.locationCanvas.hover();
        const firstLegend = this.locationLegendItems.first();
        await expect(firstLegend).toBeVisible();
        await firstLegend.click();
        await firstLegend.click();
    }

    async verifySidebarSearchAndToggle(keyword: string) 
    {
        await expect(this.sidebarSearchInput).toBeVisible({ timeout: 10000 });
        await this.sidebarSearchInput.fill(keyword);
        await expect(this.sidebarMenuItems).toHaveCount(1);
        await expect(this.sidebarMenuItems.first()).toContainText(keyword);
        await this.sidebarToggleIcon.click();
        await expect(this.sidebar).toHaveClass(/toggled/);
        await this.sidebarToggleIcon.click();
        await expect(this.sidebar).not.toHaveClass(/toggled/);
        await this.sidebarSearchInput.clear();
    }

    async verifyEssDashboardWidgets() 
    {
        await expect(this.timeAtWorkWidget).toBeVisible({ timeout: 10000 });
        await expect(this.quickLaunchWidget).toBeVisible({ timeout: 10000 });
        await expect(this.buzzLatestPostsWidget).toBeVisible({ timeout: 10000 });
        //Verifying Admin-only / restricted widgets are hidden.
        await expect(this.subUnitChartWidget).toBeHidden();
        await expect(this.locationChartWidget).toBeHidden();
    }

    async verifyUserDropdownMenu() 
    {
        await this.userDropdown.click();
        await expect(this.aboutMenuItem).toBeVisible();
        await expect(this.supportMenuItem).toBeVisible();
        await expect(this.changePasswordMenuItem).toBeVisible();
        await expect(this.logoutMenuItem).toBeVisible();

        await this.aboutMenuItem.click();
        await expect(this.aboutDialog).toBeVisible({ timeout: 10000 });
        await expect(this.aboutDialog).toContainText('OrangeHRM');
        await expect(this.aboutDialog).toContainText('Version');
        await expect(this.aboutDialog).toContainText('Active Employees');
        await expect(this.aboutDialog).toContainText('Employees Terminated');
        await this.aboutCloseButton.click();
        await expect(this.aboutDialog).toBeHidden();
        
        await this.userDropdown.click();
        await this.supportMenuItem.click();
        await expect(this.page).toHaveURL(/\/help\/support/);

        await this.userDropdown.click();
        await this.changePasswordMenuItem.click();
        await expect(this.page).toHaveURL(/\/pim\/updatePassword/);
    }

}
