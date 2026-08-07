import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import loginData from '../test-data/loginData.json';

test.describe('Login Module', () => {

    test('Verify user can login with valid credentials', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const homePage = new HomePage(page);

        await loginPage.navigate('/');

        await loginPage.login(
            loginData.validUser.username,
            loginData.validUser.password
        );

        await expect(homePage.logoutLink).toBeVisible();
    });

});