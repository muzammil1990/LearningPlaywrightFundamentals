import { test, expect } from '@playwright/test';

test.describe('Scroll to Element - TestingAcademy', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://app.thetestingacademy.com/playwright/widgets/scroll');
    });

    test('scroll to view', async ({ page }) => {
        // 1) scrollIntoViewIfNeeded — Playwright does the scroll for you

        await page.getByTestId('deep-anchor').scrollIntoViewIfNeeded();
        await page.getByTestId('deep-anchor').click();


        // 2x scrollBy 1000 px
        //  page.evaluate - this can execute a JS code
                                            //   x - horizontal, y - vertical
        await page.evaluate(() => window.scrollBy(0, 1000));


        // 3) jump to bottom                   x - horizontal, y - vertical
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await expect(page.getByTestId('cta-button')).toBeEnabled();

        // 4) jump back to top
        await page.evaluate(() => window.scrollTo(0, 0));

    });

});