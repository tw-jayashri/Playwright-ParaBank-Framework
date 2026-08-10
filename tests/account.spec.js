import { test, expect } from '../fixtures/testFixture';

test.describe('Account Management Module', () => {

    test.beforeEach(async ({ loginPage }) => {

        await test.step('Navigate to ParaBank', async () => {
            await loginPage.navigate('/');
        });

        await test.step('Login with valid credentials', async () => {

            await loginPage.login('john', 'demo');

        });

    });

    test('Verify user can open a new savings account', async ({
        accountOverviewPage,
        openNewAccountPage
    }) => {

        await test.step('Open Accounts Overview', async () => {

            await accountOverviewPage.openAccountOverview();

        });

        await test.step('Open New Account page', async () => {

            await accountOverviewPage.openNewAccount();

        });

        await test.step('Open a new Savings account', async () => {

            await openNewAccountPage.openSavingsAccount();

        });

        await test.step('Verify new account was created', async () => {

            await expect(
                openNewAccountPage.accountOpenedHeading
            ).toBeVisible();

            await expect(
                openNewAccountPage.successMessage
             ).toBeVisible();

            await expect(
                 openNewAccountPage.newAccountId
            ).toBeVisible();

             await expect(
                 openNewAccountPage.newAccountId
                ).not.toHaveText('');

        });

    });

});