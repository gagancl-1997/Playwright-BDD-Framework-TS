import { chromium, firefox, webkit, Browser, Page } from 'playwright/test';

export class BrowserManager {
    private static browsers: Browser[] = [];

    static async getPage(browserType: string): Promise<Page> {
        let browser: Browser;

        switch (browserType.toLowerCase()) {
            case 'firefox':
                browser = await firefox.launch({ headless: false });
                break;
            case 'webkit':
                browser = await webkit.launch({ headless: false });
                break;
            default:
                browser = await chromium.launch({ headless: false });
        }

        this.browsers.push(browser);
        const context = await browser.newContext();
        return context.newPage();
    }

    static async closeAll(): Promise<void> {
        await Promise.all(this.browsers.map(browser => browser.close()));
        this.browsers = [];
    }
}