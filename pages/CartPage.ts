import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../core/ui/BasePage';

export class CartPage extends BasePage {
  private readonly proceedToCheckoutBtn: Locator;
  private readonly cartItems: Locator;

  constructor(page: Page) {
    super(page);
    this.proceedToCheckoutBtn = page.locator('.check_out');
    this.cartItems = page.locator('#cart_info_table tbody tr');
  }

  async verifyCartHasItems() {
    await expect(this.cartItems.first()).toBeVisible();
    const count = await this.cartItems.count();
    expect(count).toBeGreaterThan(0);
  }

  async proceedToCheckout() {
    await this.clickElement(this.proceedToCheckoutBtn, 'Proceed To Checkout Button');
  }
}
