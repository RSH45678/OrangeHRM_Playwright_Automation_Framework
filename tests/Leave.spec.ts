import testData from '../test-data/OrangeHRMData.json';
import {test,expect} from '../fixtures/MyFixtures'
import { AllureUtils } from '../utilities/allure-utils'
import * as CommonMethods from '../utilities/CommonMethods'

test('TC_LVE_001: Verify Admin can create a new Leave Type', async ({ leavepage }) => {
    const leaveTypeName = `${testData.leave.newLeaveType} ${Date.now()}`;
    await leavepage.createNewLeaveType(leaveTypeName);
})

test('TC_LVE_002: Verify validation when creating duplicate Leave Type name', async ({ leavepage }) => {
    await AllureUtils.addTestMetadata('OrangeHRM', 'Leave', 'medium', 'TC_LVE_002');
    await leavepage.verifyCreatingDuplicateLeaveType(testData.leave.duplicateLeaveType);
})

// test('TC_LVE_003: Verify Admin can configure Work Week and add Public Holidays', async ({ leavepage }) => {
//     await AllureUtils.addTestMetadata('OrangeHRM', 'Leave', 'high', 'TC_LVE_003');
//     await leavepage.configureWorkWeek();
//     const suffix = Date.now();
//     const holidayName = `${testData.leave.holidayName} ${suffix}`;
//     const holidayDate = CommonMethods.getUniqueHolidayDate(suffix % 365);
//     await leavepage.addPublicHoliday(holidayName, holidayDate, 'Full Day');
// });

test('TC_LVE_004: Verify Admin can add Leave Entitlements to an individual employee', async ({leavepage}) => {
    await leavepage.addIndividualLeaveEntitlement(testData.leave.employeeName,testData.leave.applyLeave.leaveType,testData.leave.entitlementDays);
});

test('TC_LVE_005: Verify Admin can bulk-assign Leave Entitlements by Location or Sub Unit', async ({leavepage}) => {
    await leavepage.addBulkLeaveEntitlement(testData.leave.bulkLocation,testData.leave.leaveType,testData.leave.bulkEntitlementDays);
});

test('TC_LVE_006: Verify negative or non-numeric input validation in Entitlement field', async ({leavepage,}) => {
  for (const invalidInput of ['-5', 'abc']) 
    {
    const errorMessage = await leavepage.validateEntitlementInput(invalidInput);
    expect(errorMessage).toMatch(/Should be a number with upto 2 decimal places/i);
    }
})


// test.only('TC_LVE_011: Verify validation when To Date is earlier than From Date', async ({page,loginpage,leavepage}) => {
//     await page.goto('/web/index.php/auth/login', { waitUntil: 'domcontentloaded' })
//     await leavepage.addEntitlement('e','CAN - Bereavement', '10')
//     const errorMessage = await leavepage.validateApplyLeaveDateRange('2026-12-15','2026-12-10');
//     expect(errorMessage).toMatch(/To date should be after from date/i);
// });
