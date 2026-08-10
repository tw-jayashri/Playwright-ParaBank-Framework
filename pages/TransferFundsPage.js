import BasePage from './BasePage';

export default class TransferFundsPage extends BasePage {

    constructor(page) {
        super(page);

        this.amount = page.locator('#amount');
        this.fromAccount = page.locator('#fromAccountId');
        this.toAccount = page.locator('#toAccountId');

        this.transferButton = page.getByRole('button', {
            name: 'Transfer'
        });

        this.transferResult = page.getByText('Transfer Complete!');
    }

    async transferFunds(amount) {

        await this.amount.fill(amount.toString());

        await this.fromAccount.selectOption({
            index: 0
        });

        await this.toAccount.selectOption({
            index: 1
        });

        await this.transferButton.click();
    }
}