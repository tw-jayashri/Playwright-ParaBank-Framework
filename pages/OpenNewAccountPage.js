import BasePage from './BasePage';

export default class OpenNewAccountPage extends BasePage {

    constructor(page) {
        super(page);

        this.accountType = page.locator('#type');
        this.existingAccount = page.locator('#fromAccountId');

        this.openAccountButton = page.getByRole('button', {
            name: 'Open New Account'
        });

        this.accountOpenedHeading = page.getByRole('heading', {
            name: 'Account Opened!'
        });

        this.successMessage = page.getByText(
            'Congratulations, your account is now open.'
        );

        this.newAccountId = page.locator(
            'a[href*="activity.htm?id="]'
        );
    }

    async openSavingsAccount() {

        await this.accountType.selectOption({
            label: 'SAVINGS'
        });

        await this.existingAccount.selectOption({
            index: 0
        });

        await this.openAccountButton.click();
    }

    async getNewAccountId() {
        return await this.newAccountId.textContent();
    }
}