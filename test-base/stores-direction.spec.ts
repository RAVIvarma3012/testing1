/**
 * @fileoverview Stores - Get Direction flow.
 */

import { test } from '@playwright/test';
import { StoresPage } from '@/pages/stores.page';

/**
 * Test Case: Store Finder - Get Direction
 *
 * Steps:
 * 1. Launch the URL (uses configured baseURL; no hardcoded URL)
 * 2. Click on 'Stores' icon/link
 * 3. Enter the pincode as '500085'
 * 4. Click on 'Find Stores' button
 * 5. Click on the first 'Get Direction' link
 * 6. Verify user is able to see 'Directions'
 */
test('Stores: user can open Directions from first store result', async ({ page, baseURL }) => {
    const storesPage = new StoresPage(page);

    await test.step('Launch the application URL', async () => {
        // Use Playwright configured baseURL (or env-driven config). Do not hardcode.
        await page.goto(baseURL ?? '/');
    });

    await test.step("Click on 'Stores' icon/link", async () => {
        await storesPage.openStores();
    });

    await test.step("Enter pincode '500085'", async () => {
        // Pincode is not a secret; safe to use in logs.
        await storesPage.enterPincode('500085');
    });

    await test.step("Click on 'Find Stores' button", async () => {
        await storesPage.clickFindStores();
    });

    await test.step("Click first 'Get Direction'", async () => {
        await storesPage.clickFirstGetDirection();
    });

    await test.step("Verify 'Directions' is visible", async () => {
        await storesPage.assertDirectionsVisible();
    });
});
