import {Page,Locator,expect} from '@playwright/test'
import * as CommonMethods from '../utilities/CommonMethods'

export class LoginPage
{
    readonly page:Page
    readonly usernameInput:Locator
    readonly passwordInput:Locator
    readonly loginButton:Locator
    readonly errorMessage:Locator
    readonly fieldErrorMessages:Locator
    readonly forgotPasswordLink:Locator
    readonly resetUsernameInput:Locator
    readonly resetPasswordButton:Locator
    readonly cancelButton:Locator
    readonly resetSuccessTitle:Locator
    readonly companyLogo:Locator
    readonly footerCopyright:Locator
    readonly socialMediaIcons:Locator
    readonly userProfileDropdown:Locator
    readonly logoutOption:Locator
    readonly adminMenu: Locator;
    readonly addButton: Locator;
    readonly userRoleDropdown: Locator;
    readonly essRoleOption: Locator;
    readonly employeeNameInput: Locator;
    readonly employeeAutocompleteOptions: Locator;
    readonly statusDropdown: Locator;
    readonly enabledStatusOption: Locator;
    readonly newUsernameInput: Locator;
    readonly newPasswordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly saveButton: Locator;

    constructor(page:Page)
    {
        this.page=page
        this.usernameInput=page.locator('input[name="username"]')
        this.passwordInput=page.locator('input[name="password"]')
        this.loginButton=page.locator('button[type="submit"]')
        this.errorMessage=page.locator('.oxd-alert-content-text')
        this.fieldErrorMessages=page.locator('.oxd-input-field-error-message')
        this.forgotPasswordLink=page.locator('.orangehrm-login-forgot-header')
        this.resetUsernameInput = page.locator('input[name="username"]');
        this.resetPasswordButton=page.locator('.orangehrm-forgot-password-button--reset')
        this.cancelButton=page.getByRole('button', {name:'Cancel'})
        this.resetSuccessTitle=page.locator('.orangehrm-forgot-password-title')
        this.companyLogo=page.locator('.orangehrm-login-branding img')
        this.footerCopyright=page.locator('.orangehrm-copyright-wrapper')
        this.socialMediaIcons=page.locator('svg.orangehrm-sm-icon')
        this.userProfileDropdown=page.locator('.oxd-userdropdown-tab')
        this.logoutOption=page.getByRole('menuitem',{name:'Logout'})   
        this.adminMenu = page.getByRole('link', { name: 'Admin' });
        this.addButton = page.getByRole('button', { name: /Add/i });  
        this.userRoleDropdown = page
        .locator('.oxd-input-group').filter({ hasText: 'User Role' })
        .locator('.oxd-select-text');this.essRoleOption = page.getByRole('option', { name: 'ESS', exact: true }); 
        this.employeeNameInput = page.getByPlaceholder('Type for hints...');
        this.employeeAutocompleteOptions = page.locator('[role="listbox"] [role="option"]'); 
        this.statusDropdown = page
        .locator('.oxd-input-group').filter({ hasText: 'Status' })
        .locator('.oxd-select-text');
        this.enabledStatusOption = page.getByRole('option', { name: 'Enabled', exact: true }); 
        this.newUsernameInput = page.locator('.oxd-input-group').filter({ hasText: 'Username' }).locator('input');
        this.newPasswordInput = page.locator('.oxd-input-group').filter({ hasText: /^Password$/ }).locator('input');
        this.confirmPasswordInput = page.locator('.oxd-input-group').filter({ hasText: 'Confirm Password' }).locator('input');
        this.saveButton = page.getByRole('button', { name: 'Save', exact: true });
    }

    async gotoUrl()
    {
        await CommonMethods.navigateToUrl(this.page,process.env.BASE_URL!)
    }
    async login(username:string, password: string)
    {
        await CommonMethods.enterText(this.usernameInput,username, "Username")
        await CommonMethods.enterText(this.passwordInput,password, "Password")
        await CommonMethods.click(this.loginButton)
    }

    async createEssUser(): Promise<boolean> 
    {
        if (!process.env.ESS_USERNAME || !process.env.ESS_PASSWORD) 
        {
            throw new Error('ESS_USERNAME or ESS_PASSWORD is missing in .env');
        }
        //Log in as Admin to create the ESS user
        await this.gotoUrl();
        await this.login(process.env.ADMIN_USERNAME!, process.env.ADMIN_PASSWORD!);
        await expect(this.page).toHaveURL(/\/dashboard\/index/, { timeout: 15000 });

        //Navigate to Admin > User Management > Users > Add
        await this.page.getByRole('link', { name: 'Admin' }).click();
        await expect(this.page).toHaveURL(/\/admin\/viewSystemUsers/, { timeout: 15000 });

        await this.page.getByRole('button', { name: 'Add' }).click();
        await expect(this.page).toHaveURL(/\/admin\/saveSystemUser/, { timeout: 15000 });

        const userRoleDropdown = this.page.locator('.oxd-input-group').filter({ hasText: 'User Role' }).locator('.oxd-select-text');
        await userRoleDropdown.click();
        await this.page.getByRole('option', { name: 'ESS', exact: true }).click();

        const employeeNameInput = this.page.getByPlaceholder('Type for hints...');
        await employeeNameInput.fill('a');
        const firstSuggestion = this.page.locator('.oxd-autocomplete-dropdown [role="option"]').first();
        await expect(firstSuggestion).toBeVisible({ timeout: 10000 });
        await firstSuggestion.click();

        const statusDropdown = this.page.locator('.oxd-input-group').filter({ hasText: 'Status' }).locator('.oxd-select-text');
        await statusDropdown.click();
        await this.page.getByRole('option', { name: 'Enabled', exact: true }).click();

        // 6. Fill Username, Password, and Confirm Password
        const usernameInput = this.page.locator('.oxd-input-group').filter({ hasText: 'Username' }).locator('input');
        const passwordInput = this.page.locator('.oxd-input-group').filter({ hasText: /^Password/ }).locator('input');
        const confirmPasswordInput = this.page.locator('.oxd-input-group').filter({ hasText: 'Confirm Password' }).locator('input');

        await usernameInput.fill(process.env.ESS_USERNAME);
        await passwordInput.fill(process.env.ESS_PASSWORD);
        await confirmPasswordInput.fill(process.env.ESS_PASSWORD);

        const saveButton = this.page.getByRole('button', { name: 'Save' });
        await saveButton.click();

        const saved = this.page.waitForURL(/\/admin\/viewSystemUsers/, { timeout: 15000 });
        const validationError = this.page.locator('.oxd-input-field-error-message').first();

        await Promise.race([
            saved,
            validationError.waitFor({ state: 'visible', timeout: 15000 }).then(async () => {
                throw new Error(`Add User failed: ${(await validationError.innerText()).trim()}`);
            }),
        ]);
        return true;
    }
    async logout()
    {
        await CommonMethods.click(this.userProfileDropdown)
        await CommonMethods.click(this.logoutOption)
    }
    async verifyErrorMessage(expectedErrorMsg:string)
    {
        await expect(this.errorMessage).toHaveText(expectedErrorMsg)
    }
}