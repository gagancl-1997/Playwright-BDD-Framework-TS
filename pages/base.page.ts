import {Page} from "playwright";

export class Basepage{

    constructor(protected page: Page) {}

        async navigation(url: any) {
            await this.page.goto(url);
        }

}