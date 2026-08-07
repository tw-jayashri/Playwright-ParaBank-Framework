import { test, expect } from '@playwright/test';

import RegistrationPage from '../pages/RegistrationPage';
import HomePage from '../pages/HomePage';

import { generateRandomUser } from '../utils/randomData';

test.describe('Registration Module', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto('/');

    });

    test('Register a new customer', async ({ page }) => {

        const registrationPage = new RegistrationPage(page);
        const homePage = new HomePage(page);

        const user = generateRandomUser();

        await registrationPage.register(user);

        await expect(homePage.logoutLink).toBeVisible();

    });

});