import { test, expect } from '../fixtures/testFixture';

test.describe('Transfer Funds Module', () => {

    test.beforeEach(async ({ loginPage }) => {

        await test.step('Navigate to ParaBank', async () => {
            await loginPage.navigate('/');
        });

        await test.step('Login with valid credentials', async () => {
            await loginPage.login('john', 'demo');
        });

    });

    test('Verify user can transfer funds', async ({
        page,
        transferFundsPage
    }) => {

        await test.step('Open Transfer Funds page', async () => {

            await page.getByRole('link', {
                name: 'Transfer Funds'
            }).click();

        });

        await test.step('Transfer funds', async () => {

            await transferFundsPage.transferFunds(10);

        });

        await test.step('Verify transfer completed', async () => {

            await expect(
                transferFundsPage.transferResult
            ).toBeVisible();

        });

    });

});