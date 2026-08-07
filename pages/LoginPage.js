import BasePage from './BasePage';

export default class LoginPage extends BasePage {

    constructor(page) {
        super(page);

        this.username = page.locator('input[name="username"]');
        this.password = page.locator('input[name="password"]');
        this.loginButton = page.locator('input[value="Log In"]');
        this.errorMessage = page.locator('.error');
    }

    async login(username, password) {

        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();

    }

    async getErrorMessage() {

        return await this.errorMessage.textContent();

    }
}