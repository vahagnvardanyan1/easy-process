const { test, expect } = require('@playwright/test');

test.describe('Footer Color Verification', () => {
    test('Validates the footer background color matches the new specifications', async ({ page }) => {
        await page.goto('/')
        const footerColor = await page.evaluate(() => {
            return window.getComputedStyle(document.querySelector('footer')).backgroundColor;
        });
        expect(footerColor).toBe('rgb(18, 52, 86)'); // Verify with updated footer color #123456
    });

    test('Footer maintains color across different browsers', async ({ browserName, page }) => {
        test.skip(browserName !== 'chromium' && browserName !== 'firefox' && browserName !== 'webkit', 'Select major browsers only');
        await page.goto('/')
        const footer = await page.$('footer');
        const footerColor = await footer.evaluate(el => window.getComputedStyle(el).backgroundColor);
        expect(footerColor).toBe('rgb(18, 52, 86)');
    });

    test('Responsive behavior test for footer color on mobile', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE size
        await page.goto('/')
        const footerColor = await page.evaluate(() => {
            return window.getComputedStyle(document.querySelector('footer')).backgroundColor;
        });
        expect(footerColor).toBe('rgb(18, 52, 86)');
    });
});