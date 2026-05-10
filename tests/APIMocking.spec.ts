import { test } from '@playwright/test';

test('API Mocking Demo', { tag: '@Api Mocking' }, async ({ page }) => {


    await page.route('https://conduit-api.bondaracademy.com/api/tags', async (route) => {

        const tags = {
            "tags": [
                "Virat",
                "CR7",
                "Fererer",
                "BMW"
            ]
        }
        // await route.fulfill({
        //     body: JSON.stringify(tags)

        // });

        
        if(route.request().method().includes('GET')){
            await route.fulfill({body: JSON.stringify(tags)})
        }
        else
            await route.continue();
    });

    await page.pause();
    await page.goto('https://conduit.bondaracademy.com/');
    await page.waitForTimeout(2000);
})