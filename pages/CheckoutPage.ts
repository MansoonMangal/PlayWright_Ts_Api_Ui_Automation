import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../core/ui/BasePage';

export class CheckoutPage extends BasePage {
  private readonly addressDetails: Locator;
  private readonly placeOrderBtn: Locator;
  private readonly commentInput: Locator;

  constructor(page: Page) {
    super(page);
    this.addressDetails = page.locator('#address_delivery');
    this.commentInput = page.locator('textarea[name="message"]');
    this.placeOrderBtn = page.locator('a[href="/payment"]');
  }

  async verifyAddressDetailsVisibility() {
    await expect(this.addressDetails).toBeVisible();
  }

  async addComment(comment: string) {
    await this.fillText(this.commentInput, comment, 'Order Comment');
  }

  async placeOrder() {
    await this.clickElement(this.placeOrderBtn, 'Place Order Button');
  }
}
