import BasePage from './BasePage';

export default class HomePage extends BasePage {

    constructor(page) {
        super(page);

        this.logoutLink = page.locator('text=Log Out');
        this.accountOverview = page.locator('text=Accounts Overview');
    }

    async isUserLoggedIn() {
        return await this.logoutLink.isVisible();
    }
}