import {Page, Locator} from "playwright";

export class WaitHelper {

    static async waitForElement(page: Page, selector: string, timeout: number = 5000): Promise<void> {
        await page.waitForSelector(selector, { timeout });
    }   

    static async waitForElementToBeVisible(page: Page, selector: string, timeout: number = 5000): Promise<void> {
        await page.waitForSelector(selector, { state: 'visible', timeout });
    }

    static async waitForVisibility(locator: Locator, timeout: number = 5000){
        await locator.waitFor({ state: 'visible', timeout });
    }

    static async waitForElementToBeHidden(page: Page, selector: string, timeout: number = 5000): Promise<void> {
        await page.waitForSelector(selector, { state: 'hidden', timeout });
    }

    static async waitForElementToBeAttached(page: Page, selector: string, timeout: number = 5000): Promise<void> {
        await page.waitForSelector(selector, { state: 'hidden', timeout });
    }

    static async waitNavigation(page: Page, selector: string, timeout: number = 5000): Promise<void> {
        await page.waitForLoadState('networkidle', { timeout });
    }

    //  Static wait for a specific condition to be true
    static async staticWait(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

}