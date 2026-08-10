import { test as base } from '@playwright/test';

import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';
import AccountOverviewPage from '../pages/AccountOverviewPage';
import OpenNewAccountPage from '../pages/OpenNewAccountPage';

export const test = base.extend({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);
    },

    homePage: async ({ page }, use) => {

        const homePage = new HomePage(page);

        await use(homePage);
    },

    accountOverviewPage: async ({ page }, use) => {

        const accountOverviewPage =
            new AccountOverviewPage(page);

        await use(accountOverviewPage);
    },

    openNewAccountPage: async ({ page }, use) => {

        const openNewAccountPage =
            new OpenNewAccountPage(page);

        await use(openNewAccountPage);
    }

});

export { expect } from '@playwright/test';