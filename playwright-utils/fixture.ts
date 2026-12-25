import {Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import {BrowserManager} from './browserManager';
import { ENV } from '../config/env';

setDefaultTimeout(30 * 1000);

Before(async function () {
    const page = await BrowserManager.getPage(ENV.browser);
    this.page = page;
});

After(async function (scenario) {
    if (this.page && scenario.result?.status === 'FAILED') {
        await this.page.screenshot({ path: `reports/${scenario.pickle.name}.png`, fullPage: true });
    }
    if (this.page) {
        await this.page.close();
    }
    await BrowserManager.closeAll();
});
