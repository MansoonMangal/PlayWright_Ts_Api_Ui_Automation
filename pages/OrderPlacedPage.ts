import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../core/ui/BasePage';

export class OrderPlacedPage extends BasePage {
  private readonly orderPlacedHeader: Locator;
  private readonly continueBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.orderPlacedHeader = page.locator('h2[data-qa="order-placed"]');
    this.continueBtn = page.locator('a[data-qa="continue-button"]');
  }

  async verifyOrderPlaced() {
    await expect(this.orderPlacedHeader).toBeVisible();
    await expect(this.orderPlacedHeader).toHaveText(/Order Placed!/i);
  }

  async clickContinue() {
    await this.clickElement(this.continueBtn, 'Continue Button');
  }
}
