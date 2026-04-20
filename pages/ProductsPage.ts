import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../core/ui/BasePage';

export class ProductsPage extends BasePage {
  private readonly firstProductAddToCartBtn: Locator;
  private readonly viewCartModalBtn: Locator;
  private readonly continueShoppingModalBtn: Locator;

  constructor(page: Page) {
    super(page);
    // Selects the add to cart button of the first product
    this.firstProductAddToCartBtn = page.locator('.features_items .col-sm-4').first().locator('.add-to-cart').first();
    this.viewCartModalBtn = page.locator('div.modal-content a[href="/view_cart"]');
    this.continueShoppingModalBtn = page.locator('div.modal-content button.btn-success');
  }

  async addFirstProductToCart() {
    // Scroll a little bit to ensure visibility if an ad is blocking
    await this.firstProductAddToCartBtn.scrollIntoViewIfNeeded();
    await this.clickElement(this.firstProductAddToCartBtn, 'Add First Product To Cart');
  }

  async navigateToCartFromModal() {
    await this.clickElement(this.viewCartModalBtn, 'View Cart Modal Link');
  }

  async clickContinueShopping() {
    await this.clickElement(this.continueShoppingModalBtn, 'Continue Shopping Modal Button');
  }
}
