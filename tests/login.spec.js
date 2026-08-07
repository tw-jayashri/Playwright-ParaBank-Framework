import { test, expect } from '../fixtures/testFixture';
import loginData from '../test-data/loginData.json';

test.describe('Login Module', () => {

    test.beforeEach(async ({ loginPage }) => {

        await test.step('Navigate to ParaBank', async () => {
            await loginPage.navigate('/');
        });

    });

    for (const data of loginData) {

        test(data.testName, async ({ loginPage, homePage }) => {

            await test.step('Enter login credentials', async () => {

                await loginPage.username.fill(data.username);
                await loginPage.password.fill(data.password);

            });

            await test.step('Click Login button', async () => {

                await loginPage.loginButton.click();

            });

            if (data.expectedResult === 'success') {

                await test.step('Verify successful login', async () => {

                    await expect(homePage.logoutLink).toBeVisible();

                });

            } else {

                await test.step('Verify login error message', async () => {

                    await expect(loginPage.errorMessage).toBeVisible();

                });

            }

        });

    }

});