import { Page, Locator, expect } from '@playwright/test';
import * as CommonMethods from '../utilities/CommonMethods'

export class LeavePage 
{
    readonly page: Page;
    readonly leaveMenu: Locator;
    readonly configureTab: Locator;
    readonly leaveTypesMenuItem: Locator;
    readonly addButton: Locator;
    readonly leaveTypeNameInput: Locator;
    readonly situationalCheckbox: Locator;
    readonly saveButton: Locator;
    readonly successToast: Locator;
    readonly leaveTypesTable: Locator;
    readonly workWeekMenuItem: Locator;
    readonly holidaysMenuItem: Locator;
    readonly holidayNameInput: Locator;
    readonly holidayDateInput: Locator;
    readonly fullHalfDayDropdown: Locator;
    readonly holidaysTable: Locator;
    readonly tableBody: Locator;
    readonly entitlementsTab: Locator;
    readonly addEntitlementsItem: Locator;
    readonly individualEmployeeRadio: Locator;
    readonly employeeNameInput: Locator;
    readonly employeeAutocompleteOptions: Locator;
    readonly leaveTypeDropdown: Locator;
    readonly leavePeriodDropdown: Locator;
    readonly entitlementInput: Locator;
    readonly confirmButton: Locator;
    readonly multipleEmployeesRadio: Locator;
    readonly locationDropdown: Locator;
    readonly subUnitDropdown: Locator;
    readonly applyLeaveTab: Locator;
    readonly myLeaveTab: Locator;
    readonly fromDateInput: Locator;    
    readonly toDateInput: Locator;
    readonly commentTextarea: Locator;
    readonly applyButton: Locator;

    constructor(page: Page) 
    {
        this.page = page;
        this.leaveMenu = page.getByRole('link', { name: 'Leave', exact: true });
        this.configureTab = page.locator('.oxd-topbar-body-nav-tab').filter({ hasText: 'Configure' });
        this.leaveTypesMenuItem = page.getByRole('menuitem', { name: 'Leave Types' });
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.leaveTypeNameInput = page.locator('.oxd-input-group').filter({ hasText: 'Name' }).locator('input');
        this.situationalCheckbox = page.locator('.oxd-input-group').filter({ hasText: 'Is Entitlement Situational' }).locator('.oxd-checkbox-input');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.successToast = page.locator('.oxd-toast-content');
        this.leaveTypesTable = page.locator('.oxd-table-body');
        this.workWeekMenuItem = page.getByRole('menuitem', { name: 'Work Week' });
        this.holidaysMenuItem = page.getByRole('menuitem', { name: 'Holidays' });
        this.holidayNameInput = page.locator('.oxd-input-group').filter({ hasText: 'Name' }).locator('input');
        this.holidayDateInput = page.locator('.oxd-input-group').filter({ hasText: 'Date' }).locator('input');
        this.fullHalfDayDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Full Day/ Half Day' }).locator('.oxd-select-text');
        this.holidaysTable = page.locator('.oxd-table-body');
        this.tableBody = page.locator('.oxd-table-body');
        this.entitlementsTab = page.locator('.oxd-topbar-body-nav-tab').filter({ hasText: 'Entitlements' });
        this.addEntitlementsItem = page.getByRole('menuitem', { name: 'Add Entitlements' });
        this.individualEmployeeRadio = page.getByRole('radio', { name: 'Individual Employee' });
        this.employeeNameInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Name' }).locator('input');
        this.employeeAutocompleteOptions = page.locator('[role="listbox"] [role="option"]');
        this.leaveTypeDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Leave Type' }).locator('.oxd-select-text');
        this.leavePeriodDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Leave Period' }).locator('.oxd-select-text');
        this.entitlementInput = page.locator('.oxd-input-group').filter({ hasText: 'Entitlement' }).locator('input');
        this.confirmButton = page.getByRole('button', { name: 'Confirm' });     
        this.multipleEmployeesRadio = page.getByRole('radio', { name: 'Multiple Employees' });
        this.locationDropdown = page.locator('.oxd-input-group').filter({ hasText: /^Location/ }).locator('.oxd-select-text'); 
        this.subUnitDropdown = page.locator('.oxd-input-group').filter({ hasText: /^Sub Unit/ }).locator('.oxd-select-text');
        this.applyLeaveTab = page.getByRole('link', { name: 'Apply' });
        this.myLeaveTab = page.getByRole('link', { name: 'My Leave' });
        this.fromDateInput = page.locator('.oxd-input-group').filter({ hasText: /^From Date/ }).locator('input');
        this.toDateInput = page.locator('.oxd-input-group').filter({ hasText: /^To Date/ }).locator('input');
        this.commentTextarea = page.locator('.oxd-input-group').filter({ hasText: /^Comments/ }).locator('textarea');
        this.applyButton = page.getByRole('button', { name: 'Apply' }); 
    }

    
    async navigateToLeaveTypes() 
    {
        // Open Dashboard using the saved login session
        await this.page.goto('/web/index.php/dashboard/index');
        await expect(this.page).toHaveURL(/dashboard\/index/)
        await expect(this.leaveMenu).toBeVisible({ timeout: 15000 });
        await CommonMethods.click(this.leaveMenu)
        await CommonMethods.click(this.configureTab)
        await CommonMethods.click(this.leaveTypesMenuItem)
        await expect(this.page).toHaveURL(/\/leave\/leaveTypeList/);
    }
    async navigateToWorkWeek()
    {
        await this.page.goto('/web/index.php/dashboard/index');
        await expect(this.page).toHaveURL(/dashboard\/index/)
        await expect(this.leaveMenu).toBeVisible({ timeout: 15000 });
        await CommonMethods.click(this.leaveMenu)
        await CommonMethods.click(this.configureTab)
        await CommonMethods.click(this.workWeekMenuItem)
        await expect(this.page).toHaveURL(/\/leave\/defineWorkWeek/);
    }

    async verifyLeaveType(name: string) 
    {
        await expect(this.page.getByRole('cell', { name, exact: true })).toBeVisible();
    }
    
    async createNewLeaveType(name: string) 
    {
        await this.navigateToLeaveTypes();
        await CommonMethods.click(this.addButton)
        await this.leaveTypeNameInput.fill(name);
        const noOption = this.page.getByText('No', { exact: true });
        await CommonMethods.click(noOption)
        await expect(this.saveButton).toBeEnabled();
        await CommonMethods.click(this.saveButton)
        await expect(this.successToast).toBeVisible({ timeout: 10000 });
        await this.verifyLeaveType(name);
    }

    async verifyCreatingDuplicateLeaveType(duplicateName: string)
    {
        await this.navigateToLeaveTypes();
        await CommonMethods.click(this.addButton)
        await expect(this.page).toHaveURL(/\/leave\/defineLeaveType/);
        await CommonMethods.enterText(this.leaveTypeNameInput,duplicateName,'')
    
        const errorMessage = this.page.locator('.oxd-input-field-error-message');
        await expect(errorMessage).toBeVisible({ timeout: 10000 });
        await expect(errorMessage).toHaveText('Already exists');
        await expect(this.page).toHaveURL(/\/leave\/defineLeaveType/);
    }

    async configureWorkWeek() 
    {
        await this.navigateToWorkWeek()
        //Only update Saturday/Sunday if not already set to 'Non-working Day'
        for (const day of ['Saturday', 'Sunday']) 
            {
                const dayDropdown = this.page.locator('.oxd-input-group').filter({ hasText: day }).locator('.oxd-select-text');
                const currentValue = (await dayDropdown.innerText()).trim();
                if (currentValue !== 'Non-working Day' && (await dayDropdown.isEnabled())) 
                    {
                        await CommonMethods.click(dayDropdown)
                        const option = this.page.getByRole('option', { name: 'Non-working Day' });
                        if (await option.isEnabled()) 
                            {
                                await CommonMethods.click(option)
                            }
                    }
            }
        await this.saveButton.click();
        await expect(this.successToast).toBeVisible({ timeout: 10000 });
    }

    async addPublicHoliday(holidayName: string, holidayDate: string, dayType: string = 'Full Day') 
    {
        await CommonMethods.click(this.configureTab)
        await CommonMethods.click(this.holidaysMenuItem)
        await expect(this.page).toHaveURL(/\/leave\/viewHolidayList/);

        await CommonMethods.click(this.addButton)
        await expect(this.page).toHaveURL(/\/leave\/saveHolidays/);

        await CommonMethods.enterText(this.holidayNameInput, holidayName, 'Holiday Name');
        await this.holidayDateInput.clear();
        await CommonMethods.enterText(this.holidayDateInput, holidayDate, 'Holiday Date');
        await this.holidayDateInput.press('Tab');

        //Only change Full/Half Day if it is not already set to the desired value
        const currentDayType = (await this.fullHalfDayDropdown.innerText()).trim();
        if (currentDayType !== dayType) 
        {
            await this.fullHalfDayDropdown.click();
            const option = this.page.locator('.oxd-select-dropdown .oxd-select-option').filter({ hasText: new RegExp(`^${dayType}$`) }).first();
            await option.click({ timeout: 10000 });
        } 
        else 
        
            {
            // Ensure popup isn't left open over Save
            await this.page.keyboard.press('Escape');
        }

        await CommonMethods.click(this.saveButton)
        await expect(this.successToast).toBeVisible({ timeout: 10000 });
        await expect(this.holidaysTable).toContainText(holidayName, { timeout: 10000 });
    }

    async addIndividualLeaveEntitlement(employeeName: string,leaveType: string,entitlementDays: string,leavePeriod?: string) 
    {
        if (!this.page.url().includes('/dashboard/index') && !this.page.url().includes('/leave/')) 
            {
                await this.page.goto('/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded' });
            }

        await CommonMethods.click(this.leaveMenu);
        await CommonMethods.click(this.entitlementsTab);
        await CommonMethods.click(this.addEntitlementsItem);
        await expect(this.page).toHaveURL(/\/leave\/addLeaveEntitlement/);

        if (!(await this.individualEmployeeRadio.isChecked())) 
            {
                await this.individualEmployeeRadio.check({ force: true });
            }
        await CommonMethods.enterText(this.employeeNameInput, employeeName, 'Employee Name');
        const employeeOption = this.page.locator('.oxd-autocomplete-dropdown .oxd-autocomplete-option').filter({ hasText: employeeName }).first();
        await expect(employeeOption).toBeVisible({ timeout: 10000 });
        await CommonMethods.click(employeeOption)
        await CommonMethods.selectDropdownOption(this.leaveTypeDropdown, leaveType, this.page);
        if (leavePeriod) 
        {
            await CommonMethods.selectDropdownOption(this.leavePeriodDropdown, leavePeriod, this.page);
        }
        await CommonMethods.enterText(this.entitlementInput, entitlementDays, 'Entitlement');
        await CommonMethods.click(this.saveButton);
        await expect(this.confirmButton).toBeVisible({ timeout: 10000 });
        await CommonMethods.click(this.confirmButton);
        await CommonMethods.verifyToastMessage(this.page, 'Successfully Saved');
    }

    async addBulkLeaveEntitlement(location: string,leaveType: string,entitlementDays: string) 
    {
        if (!this.page.url().includes('/dashboard/index') && !this.page.url().includes('/leave/')) 
        {
            await this.page.goto('/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded' });
        }
        await CommonMethods.click(this.leaveMenu);
        await CommonMethods.click(this.entitlementsTab);
        await CommonMethods.click(this.addEntitlementsItem);
        await expect(this.page).toHaveURL(/\/leave\/addLeaveEntitlement/);
        await this.multipleEmployeesRadio.check({ force: true });
        await expect(this.locationDropdown).toBeVisible({ timeout: 10000 });
        await CommonMethods.selectDropdownOption(this.locationDropdown, location, this.page);
        await CommonMethods.selectDropdownOption(this.leaveTypeDropdown, leaveType, this.page);
        await CommonMethods.enterText(this.entitlementInput, entitlementDays, 'Entitlement');
        //await expect(this.page.getByText(/Matches \d+ employee/i)).toBeVisible({ timeout: 10000 });

        const noMatchText = this.page.getByText(/matches no employee/i)
        await expect(noMatchText).toBeHidden({ timeout: 10000 });
        const matchCountText = this.page.getByText(/Match(es|ing)?\s+\(?\d+\)?\s+employee/i);     
        await expect(matchCountText).toBeVisible({ timeout: 15000 });

        await CommonMethods.click(this.saveButton);
        await expect(this.confirmButton).toBeVisible({ timeout: 10000 });
        await CommonMethods.click(this.confirmButton);
        await CommonMethods.verifyToastMessage(this.page, 'Entitlement added to 2 employee');
    }

    async validateEntitlementInput(invalidValue: string): Promise<string> 
    {
        if (!this.page.url().includes('/dashboard/index') && !this.page.url().includes('/leave/')) 
        {
            await this.page.goto('/web/index.php/dashboard/index', { waitUntil: 'domcontentloaded' });
        }

        await CommonMethods.click(this.leaveMenu);
        await CommonMethods.click(this.entitlementsTab);
        await CommonMethods.click(this.addEntitlementsItem);
        await expect(this.page).toHaveURL(/\/leave\/addLeaveEntitlement/);
        await CommonMethods.enterText(this.entitlementInput, invalidValue, 'Entitlement');
        await CommonMethods.click(this.saveButton);
        const entitlementError = this.page.locator('.oxd-input-group').filter({ hasText: 'Entitlement' }).locator('.oxd-input-field-error-message');
        await expect(entitlementError).toBeVisible({ timeout: 10000 });
        return (await entitlementError.innerText()).trim();
    }

    async openMyLeave() 
    {
        await CommonMethods.click(this.myLeaveTab);
        await expect(this.page).toHaveURL(/\/leave\/viewMyLeaveList/);
    }

    getLeaveRowByDate(date: string): Locator 
    {
        return this.page.locator('.oxd-table-card').filter({ hasText: date });
    }

    async validateApplyLeaveDateRange(fromDate: string,toDate: string): Promise<string> 
    {
        if (!this.page.url().includes('/leave/applyLeave')) 
        {
            await CommonMethods.click(this.leaveMenu);
            await CommonMethods.click(this.applyLeaveTab);
            await expect(this.page).toHaveURL(/\/leave\/applyLeave/);
        }
        await this.fromDateInput.fill('');
        await CommonMethods.enterText(this.fromDateInput, fromDate, 'From Date');
        await this.fromDateInput.press('Tab');

        await this.toDateInput.fill('');
        await CommonMethods.enterText(this.toDateInput, toDate, 'To Date');
        await this.toDateInput.press('Tab');

        const toDateError = this.page.locator('.oxd-input-group').filter({ hasText: /^To Date/ }).locator('.oxd-input-field-error-message');

        await expect(toDateError).toBeVisible({ timeout: 10000 });
        return (await toDateError.innerText()).trim();
    }

    async addEntitlement(employeeName: string,leaveType: string,days: string) 
    {
        await CommonMethods.click(this.leaveMenu);
        await CommonMethods.click(this.entitlementsTab);
        await CommonMethods.click(this.addEntitlementsItem);
        await expect(this.page).toHaveURL(/leave\/addLeaveEntitlement/, { timeout: 10000 });
        await this.employeeNameInput.fill(employeeName);
        await this.employeeAutocompleteOptions.first().waitFor({ state: 'visible', timeout: 10000 });
        await this.employeeAutocompleteOptions.first().click();

        await CommonMethods.click(this.leaveTypeDropdown);
        await CommonMethods.click(this.page.getByRole('option', { name: leaveType, exact: true }));

        await CommonMethods.enterText(this.entitlementInput, days, 'Entitlement');

        await CommonMethods.click(this.saveButton);

        if (await this.confirmButton.isVisible({ timeout: 5000 }).catch(() => false)) 
        {
            await CommonMethods.click(this.confirmButton);
        }
        await CommonMethods.verifyToastMessage(this.page, 'Successfully Saved');
    }

}