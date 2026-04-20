import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../core/ui/BasePage';

export class HomePage extends BasePage {
  private readonly productsLink: Locator;
  private readonly loginSignupLink: Locator;
  private readonly contactUsLink: Locator;
  private readonly logo: Locator;

  constructor(page: Page) {
    super(page);
    this.logo = page.locator('.logo img');
    this.productsLink = page.locator('a[href="/products"]');
    this.loginSignupLink = page.locator('a[href="/login"]');
    this.contactUsLink = page.locator('a[href="/contact_us"]');
  }

  async goto() {
    await this.navigateTo('/');
  }

  async verifyHomePageLoaded() {
    await expect(this.logo).toBeVisible();
    await expect(this.page).toHaveTitle(/Automation Exercise/);
  }

  async navigateToLogin() {
    await this.clickElement(this.loginSignupLink, 'Login/Signup Link');
  }

  async navigateToProducts() {
    await this.clickElement(this.productsLink, 'Products Link');
  }

  async navigateToContactUs() {
    await this.clickElement(this.contactUsLink, 'Contact Us Link');
  }
}
