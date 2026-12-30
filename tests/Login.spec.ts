import {test,expect} from '../fixtures/MyFixtures'
//import {expect} from '@playwright/test'
import testData from '../test-data/OrangeHRMData.json'
import { AllureUtils } from '../utilities/allure-utils'
import * as CommonMethods from '../utilities/CommonMethods'

test.describe('OrangeHRM Login Module Tests',()=>{

    test.beforeEach(async ({loginpage})=>{
    await loginpage.gotoUrl()
    })

    test('TC_LOG_001: Verify login with valid Admin credentials', async({page,loginpage})=>{

        await AllureUtils.addTestMetadata('OrangeHRM','Login','critical','TC_LOG_001')
        await loginpage.login(process.env.ADMIN_USERNAME!, process.env.ADMIN_PASSWORD!)
        //the \ before / simply escapes the forward slash so JavaScript doesn't mistake it for the closing slash
        await expect(page).toHaveURL(/dashboard\/index/)
    })

    test('TC_LOG_002: Verify login with valid ESS (Employee) credentials', async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'critical', 'TC_LOG_002');
        await loginpage.login(process.env.ESS_USERNAME!,process.env.ESS_PASSWORD!);
        const invalidCredentials = page.getByText(/Invalid credentials/i);
        if (await loginpage.errorMessage.isVisible({ timeout: 3000 }).catch(() => false)) 
            {
            // User doesn't exist yet -> create ESS user, then log in again with ESS credentials
            const created = await loginpage.createEssUser();
            if (created) 
            {
            await page.context().clearCookies();
            await loginpage.gotoUrl();
            await loginpage.login(process.env.ESS_USERNAME!, process.env.ESS_PASSWORD!);
            }
        }
        //await expect(page).toHaveURL(/dashboard\/index/, { timeout: 15000 });
        await expect(page.getByRole('link', { name: 'Admin' })).toBeHidden();
    })

    test('TC_LOG_003: Verify login with invalid username and valid password',async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'High', 'TC_LOG_003');
        await loginpage.login(testData.login.invalidUser,process.env.ADMIN_PASSWORD!);
        await loginpage.verifyErrorMessage('Invalid credentials')
    })
    test('TC_LOG_004: Verify login with valid username and invalid password',async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'High', 'TC_LOG_004');
        await loginpage.login(process.env.ADMIN_USERNAME!,testData.login.invalidPass);
        await loginpage.verifyErrorMessage('Invalid credentials')
    })
    test('TC_LOG_005: Verify login with blank username and blank password',async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'High', 'TC_LOG_005');
        await loginpage.login('','')
        await expect(loginpage.fieldErrorMessages).toHaveCount(2)
        await expect(loginpage.fieldErrorMessages.first()).toHaveText('Required')
    })
    test('TC_LOG_006: Verify login with valid username and blank password',async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'High', 'TC_LOG_006');
        await loginpage.login(process.env.ADMIN_USERNAME!,'')
        await expect(loginpage.fieldErrorMessages).toHaveText('Required')
    })
    test('TC_LOG_007: Verify login with blank username and valid password',async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'High', 'TC_LOG_007');
        await loginpage.login('',process.env.ADMIN_PASSWORD!)
        await expect(loginpage.fieldErrorMessages).toHaveText('Required')
    })
    test('TC_LOG_008: Verify Password field masks entered characters',async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'Medium', 'TC_LOG_008');
        await loginpage.passwordInput.fill(testData.login.CheckMaskPassword);
        //Browser masks characters when input type is "password"
        await expect(loginpage.passwordInput).toHaveAttribute('type', 'password');
        //Ensure characters are not visible in plain text
        await expect(page.locator('body')).not.toContainText(testData.login.CheckMaskPassword);
    })
    test('TC_LOG_009: Verify case sensitivity of Username and Password',async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'Medium', 'TC_LOG_009');
        await loginpage.login(testData.login.upperUser,testData.login.upperPass)
        await loginpage.verifyErrorMessage('Invalid credentials')
    })
    test('TC_LOG_010: Verify SQL Injection handling on Login fields',async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'Critical', 'TC_LOG_010');
        await loginpage.login(testData.login.sqlInjection,testData.login.sqlInjection)
        await loginpage.verifyErrorMessage('Invalid credentials')
    })
    test('TC_LOG_011: Verify Cross-Site Scripting (XSS) prevention on Login fields',async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'High', 'TC_LOG_011');
        await loginpage.login(testData.login.xssPayload,'test')
        await loginpage.verifyErrorMessage('Invalid credentials')
    })
    test('TC_LOG_012: Verify Forgot your password link navigation and reset request', async ({ page, loginpage }) => {
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'High', 'TC_LOG_012');
        await CommonMethods.click(loginpage.forgotPasswordLink)
        await expect(page).toHaveURL(/.*requestPasswordResetCode/);
        await CommonMethods.enterText(loginpage.resetUsernameInput,'Admin','Username')
        await CommonMethods.click(loginpage.resetPasswordButton)
        // On the public demo site, SMTP is unconfigured so OrangeHRM displays the "not sent due to an error" banner
        await expect(loginpage.resetSuccessTitle).toBeVisible({ timeout: 1000 });
    })
    test('TC_LOG_013: Verify Forgot your password? with blank username',async({page,loginpage})=>{
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'Medium', 'TC_LOG_013');
        await CommonMethods.click(loginpage.forgotPasswordLink)
        await expect(page).toHaveURL(/.*requestPasswordResetCode/);
        await CommonMethods.enterText(loginpage.resetUsernameInput,'','Username')
        await CommonMethods.click(loginpage.resetPasswordButton)
        await expect(loginpage.fieldErrorMessages).toHaveText('Required')
    })
    test('TC_LOG_014: Verify Cancel button on Reset Password page',async({page,loginpage})=>{
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'Low', 'TC_LOG_014');
        await CommonMethods.click(loginpage.forgotPasswordLink)
        await CommonMethods.click(loginpage.cancelButton)
        await expect(page).toHaveURL(/.*auth\/login/)
    })
    test('TC_LOG_015: Verify Logout functionality and Back button behavior',async({page,loginpage})=>{
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'Critical', 'TC_LOG_015');
        await loginpage.login(process.env.ADMIN_USERNAME!,process.env.ADMIN_PASSWORD!)
        await expect(page).toHaveURL(/.*dashboard\/index/);
        await loginpage.logout()
        await expect(page).toHaveURL(/.*auth\/login/)
        await page.goBack()
        await expect(page).toHaveURL(/.*auth\/login/)
    })
    test('TC_LOG_017: Verify login attempt with Disabled user account',async({page,loginpage})=>{
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'High', 'TC_LOG_017');
        await loginpage.login(process.env.DISABLED_USERNAME!,process.env.DISABLED_PASSWORD!)
        await loginpage.verifyErrorMessage('Invalid credentials')
    })
    test('TC_LOG_018: Verify OrangeHRM branding logos, version info, and social links on Login page',async({page,loginpage})=>{
        await AllureUtils.addTestMetadata('OrangeHRM', 'Login', 'Low', 'TC_LOG_018');
        await expect(loginpage.companyLogo).toBeVisible()
        await expect(loginpage.footerCopyright).toContainText('OrangeHRM')
        for (const icon of await loginpage.socialMediaIcons.all()) 
        {
            await expect(icon).toBeVisible();
        }
        await expect(loginpage.socialMediaIcons).toHaveCount(4);
    })


})