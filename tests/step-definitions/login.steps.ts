import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { LoginPage } from '../../pages/login.page';
import {ENV} from "../../config/env";

let loginPage: LoginPage;

Given(`user is on the login page`, async function () {
    // [Given] Sets up the initial state of the system.
    loginPage = new LoginPage(this.page);
    await loginPage.navigation(ENV.baseUrl);
});

When(`user enters {string} and {string}`, async function (arg0: string, arg1: string) {
    // [When] Describes the action or event that triggers the scenario.
    await loginPage.login(arg0, arg1);
});

When(`user clicks the login button`, async function () {
    // [When] Describes the action or event that triggers the scenario.
    await loginPage.clickLoginButton();
});

Then(`user should be redirected to the dashboard page`, async function () {
    // [Then] Describes the expected outcome or result of the scenario.
    await loginPage.verifyDashboardNavigation();
});