import BasePage from './BasePage';

export default class AccountOverviewPage extends BasePage {

    constructor(page) {
        super(page);

        this.accountOverviewLink = page.getByRole('link', {
            name: 'Accounts Overview'
        });

        this.openNewAccountLink = page.getByRole('link', {
            name: 'Open New Account'
        });

        this.accountTable = page.locator('#accountTable');
    }

    async openAccountOverview() {
        await this.accountOverviewLink.click();
    }

    async openNewAccount() {
        await this.openNewAccountLink.click();
    }

    async getAccountNumbers() {
        return await this.accountTable.locator('a').allTextContents();
    }
}