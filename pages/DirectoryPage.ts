import { Page, Locator, expect } from '@playwright/test';
import * as CommonMethods from '../utilities/CommonMethods';

export class DirectoryPage 
{
    readonly page: Page;
    readonly directoryMenuLink: Locator;

    readonly employeeNameInput: Locator;
    readonly autocompleteOptions: Locator;
    readonly jobTitleDropdown: Locator;
    readonly locationDropdown: Locator;
    readonly searchButton: Locator;
    readonly resetButton: Locator;

    readonly employeeCards: Locator;
    readonly recordCountLabel: Locator;
    readonly noRecordsToast: Locator;
    readonly detailPanel: Locator;
    readonly detailPanelName: Locator;

    constructor(page: Page) 
    {
        this.page = page;
        this.directoryMenuLink = page.getByRole('link', { name: 'Directory' });

        this.employeeNameInput = page.getByPlaceholder('Type for hints...');
        this.autocompleteOptions = page.locator('.oxd-autocomplete-dropdown [role="option"]');
        this.jobTitleDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Job Title' }).locator('.oxd-select-text');
        this.locationDropdown = page.locator('.oxd-input-group').filter({ hasText: 'Location' }).locator('.oxd-select-text');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.resetButton = page.getByRole('button', { name: 'Reset' });
        this.employeeCards = page.locator('.orangehrm-directory-card');
        this.recordCountLabel = page.locator('.orangehrm-horizontal-padding span.oxd-text');
        this.noRecordsToast = page.locator('.oxd-toast').filter({ hasText: /no records found/i });

        this.detailPanel = page.locator('.orangehrm-corporate-directory-sidebar');
        this.detailPanelName = this.detailPanel.locator('.orangehrm-directory-card-header');
    }

    async navigateToDirectory() 
    {
        await this.page.goto('/web/index.php/dashboard/index')
        await CommonMethods.click(this.directoryMenuLink);
    }

    async searchByEmployeeName(partialName: string): Promise<string> 
    {
        await this.employeeNameInput.fill(partialName);
        await expect(this.autocompleteOptions.first()).toBeVisible({ timeout: 10000 });

        const selectedName = (await this.autocompleteOptions.first().innerText()).trim();
        await this.autocompleteOptions.first().click();

        await CommonMethods.click(this.searchButton);
        await expect(this.employeeCards.first()).toBeVisible({ timeout: 10000 });
        return selectedName;
    }

    async filterByJobTitleAndLocation(jobTitle?: string, location?: string) 
    {
        if (jobTitle) 
        {
            await CommonMethods.selectDropdownOption(this.jobTitleDropdown, jobTitle,this.page);
        }
        if (location) 
        {
            await CommonMethods.selectDropdownOption(this.locationDropdown, location,this.page);
        }
        await CommonMethods.click(this.searchButton);
    }

    async resetFilters() 
    {
        await CommonMethods.click(this.resetButton);
        await expect(this.employeeNameInput).toHaveValue('');
        await expect(this.jobTitleDropdown).toContainText('-- Select --');
        await expect(this.locationDropdown).toContainText('-- Select --');
        await expect(this.employeeCards.first()).toBeVisible({ timeout: 10000 });
    }

    async openFirstEmployeeCardDetails(): Promise<string> 
    {
        const firstCard = this.employeeCards.first();
        const cardName = (await firstCard.locator('.orangehrm-directory-card-header').innerText()).trim();
        await firstCard.click();
        await expect(this.detailPanel).toBeVisible({ timeout: 10000 });
        return cardName;
    }
}