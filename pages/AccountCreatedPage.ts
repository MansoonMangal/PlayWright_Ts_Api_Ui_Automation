import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../core/ui/BasePage';

export class AccountCreatedPage extends BasePage {
  private readonly accountCreatedHeader: Locator;
  private readonly continueBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.accountCreatedHeader = page.locator('h2[data-qa="account-created"]');
    this.continueBtn = page.locator('a[data-qa="continue-button"]');
  }

  async verifyAccountCreated() {
    await expect(this.accountCreatedHeader).toBeVisible();
    await expect(this.accountCreatedHeader).toHaveText(/Account Created!/i);
  }

  async clickContinue() {
    await this.clickElement(this.continueBtn, 'Continue Button');
  }
}
