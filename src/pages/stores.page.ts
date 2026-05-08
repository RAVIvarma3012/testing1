import { expect, Locator, Page } from '@playwright/test';
import { ActionUtils } from '@/utils/action-utils';
import { BasePage } from '@/pages/base.page';

/**
 * StoresPage encapsulates interactions with the Store Finder flow.
 *
 * Implements recorded steps:
 * 1) Open Stores
 * 2) Enter pincode
 * 3) Find stores
 * 4) Click first Get Direction
 * 5) Verify Directions indicator (pending stable selector)
 */
export class StoresPage extends BasePage {
    private readonly storesLink: Locator;
    private readonly pincodeTextbox: Locator;
    private readonly findStoresButton: Locator;
    private readonly getDirectionLink: Locator;

    constructor(page: Page) {
        super(page);

        // Recorded primary selectors (do not change)
        this.storesLink = this.page.getByRole('link', { name: 'Stores', exact: true });
        this.pincodeTextbox = this.page.getByRole('textbox');
        this.findStoresButton = this.page.getByRole('button', { name: 'Find Stores' });
        this.getDirectionLink = this.page.getByRole('link', { name: 'Get Direction' });
    }

    /**
     * Opens the Stores page/flow by clicking the Stores link/icon.
     */
    async openStores(): Promise<void> {
        this.logStep("Open 'Stores' flow");
        // Recorded: await page.getByRole('link', { name: 'Stores', exact: true }).click();
        await ActionUtils.click(this.storesLink, { page: this.page });
    }

    /**
     * Enters the provided pincode into the pincode textbox.
     *
     * @param pincode - Pincode to search stores for (e.g., "500085").
     */
    async enterPincode(pincode: string): Promise<void> {
        this.logStep(`Enter pincode: ${pincode}`);
        // Recorded: await page.getByRole('textbox').fill('500085');
        await ActionUtils.fill(this.pincodeTextbox, pincode, { page: this.page });
    }

    /**
     * Clicks the Find Stores button.
     *
     * Note: A stable "results list" selector was not provided in the recording.
     * Once available, add an expect(locator).toBeVisible() wait here.
     */
    async clickFindStores(): Promise<void> {
        this.logStep("Click 'Find Stores'");
        // Recorded: await page.getByRole('button', { name: 'Find Stores' }).click();
        await ActionUtils.click(this.findStoresButton, { page: this.page });

        // Optional wait placeholder (requires a recorded/stable selector for results)
        // TODO: Re-record and provide a selector for the results container/list item.
    }

    /**
     * Clicks the first Get Direction link from the store results.
     */
    async clickFirstGetDirection(): Promise<void> {
        this.logStep("Click first 'Get Direction'");
        // Recorded: await page.getByRole('link', { name: 'Get Direction' }).first().click();
        await ActionUtils.click(this.getDirectionLink.first(), { page: this.page });
    }

    /**
     * Asserts that the Directions indicator/button is visible.
     *
     * IMPORTANT: No selector was recorded for the verification step.
     * Preferred fix: re-record step 6 and capture the exact Playwright selector.
     * Alternative: add a stable selector in the app (e.g., data-testid="directions")
     * and update this method to use it.
     */
    async assertDirectionsVisible(): Promise<void> {
        this.logStep("Assert 'Directions' indicator is visible");

        // TODO: Replace this error with an expect-based assertion once a stable selector is provided.
        // Example (once available):
        // const directionsButton = this.page.getByRole('button', { name: 'Directions' });
        // await expect(directionsButton).toBeVisible();

        throw new Error(
            "assertDirectionsVisible() is not implemented because no selector was recorded for the 'Directions' indicator. " +
                "Please re-record step 6 to capture the exact Playwright selector, or add a stable selector in the app (e.g., data-testid='directions') and update this method accordingly."
        );
    }
}
