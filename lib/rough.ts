import { type Page, type Locator, expect } from '@playwright/test'

export class HomePage {

    private readonly page: Page;
    readonly homePageHeaderText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.homePageHeaderText = page.getByRole('heading', { name: 'Master QA Testing Through Practice' });
    }

    async getHomePageHeaderLocator(): Promise<Locator> {
        return this.homePageHeaderText;
    }

    getHomePageHeaderLocator(): Locator {
        return this.homePageHeaderText;
    }
}

//verify header 
await expect (home.getHomePageHeaderLocator).toHaveText(dataFile.homePage.homePageHeaderText);

