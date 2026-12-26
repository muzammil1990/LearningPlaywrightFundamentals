import { test, expect } from '@playwright/test';

test.describe('scroll to lazy List element ', () => {
    // this means post every X items loads then after sometime some more items of scroll loads

    test.beforeEach(async ({ page }) => {
        page.goto('https://app.thetestingacademy.com/playwright/widgets/scroll');
    });

    test('scroll to lazy list', async ({ page }) => {
        
        // 5) lazy list grows past 10 once visible
        await page.getByTestId('section-lazy').scrollIntoViewIfNeeded();
        await page.getByTestId('lazy-list').scrollIntoViewIfNeeded();

        const list = page.getByTestId('lazy-list').locator('li');
        const initialCount = await list.count();

        // scroll the LAST existing item into view — item 11 does not exist yet,
        // so nth(10) would just wait until the test times out.
        await list.last().scrollIntoViewIfNeeded();
        // poll untill the new items appened.

        await expect.poll(async () => list.count(), {
            message: 'expected items > 10',
            timeout: 10_000
        }).toBeGreaterThan(initialCount);

        const finalCount = await list.count();
        console.log(finalCount);

    })

})
