import {Page} from "@playwright/test";
import {WaitHelper} from "../utils/waitHelper";
import {Logger} from "../utils/logger";
import {Basepage} from "./base.page";
import { loginPageLocators } from "../utils/locators";

export class LoginPage extends Basepage {
    private usernameInput = loginPageLocators.usernameInput;
    private passwordInput = loginPageLocators.passwordInput;
    private loginButton = loginPageLocators.loginButton;  

    constructor(page: Page) {
        super(page);
    }

    async login(username: string, password: string): Promise<void> {
        Logger.info(`Attempting to log in with username: ${username}`);
        await WaitHelper.waitForVisibility(this.page.locator(this.usernameInput));
        await this.page.fill(this.usernameInput, username);
        await WaitHelper.waitForElementToBeVisible(this.page, this.passwordInput);
        await this.page.fill(this.passwordInput, password);
        await WaitHelper.waitForElementToBeVisible(this.page, this.loginButton);
        Logger.info(`Login button clicked for username: ${username}`);
    }

    async clickLoginButton(): Promise<void> {
        await WaitHelper.waitForElementToBeVisible(this.page, this.loginButton);
        await this.page.click(this.loginButton);
        Logger.info(`Login button clicked`);
    }

    async verifyDashboardNavigation(): Promise<void> {
        await WaitHelper.waitNavigation(this.page, this.page.url());
        const currentUrl = this.page.url();
        Logger.info(`Current URL after login: ${currentUrl}`);
    }
} 