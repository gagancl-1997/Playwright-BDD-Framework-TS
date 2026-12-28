import {test, expect} from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import {ENV} from "../../config/env";

let loginPage: LoginPage;

test('Login Tests {tag:[@e2e]}', async ({page}) => {
    loginPage = new LoginPage(page);
    await loginPage.navigation(ENV.baseUrl);
    await loginPage.login("validUser", "validPassword");
    await loginPage.clickLoginButton();
});