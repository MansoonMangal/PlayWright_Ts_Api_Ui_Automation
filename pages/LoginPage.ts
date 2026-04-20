import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../core/ui/BasePage';

export class LoginPage extends BasePage {
  // Login Form
  private readonly loginEmailInput: Locator;
  private readonly loginPasswordInput: Locator;
  private readonly loginButton: Locator;
  private readonly loginErrorMsg: Locator;

  // Signup Form
  private readonly signupNameInput: Locator;
  private readonly signupEmailInput: Locator;
  private readonly signupButton: Locator;

  constructor(page: Page) {
    super(page);
    // Login Selectors
    this.loginEmailInput = page.locator('input[data-qa="login-email"]');
    this.loginPasswordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.loginErrorMsg = page.locator('.login-form p' );

    // Signup Selectors
    this.signupNameInput = page.locator('input[data-qa="signup-name"]');
    this.signupEmailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
  }

  async verifyLoginPageLoaded() {
    await expect(this.loginEmailInput).toBeVisible();
    await expect(this.signupNameInput).toBeVisible();
  }

  async login(email: string, password: string) {
    await this.fillText(this.loginEmailInput, email, 'Login Email');
    await this.fillText(this.loginPasswordInput, password, 'Login Password');
    await this.clickElement(this.loginButton, 'Login Button');
  }

  async verifyLoginError() {
    await expect(this.loginErrorMsg).toBeVisible();
    const errorText = await this.loginErrorMsg.innerText();
    expect(errorText).toContain('incorrect');
  }

  async initiateSignup(name: string, email: string) {
    await this.fillText(this.signupNameInput, name, 'Signup Name');
    await this.fillText(this.signupEmailInput, email, 'Signup Email');
    await this.clickElement(this.signupButton, 'Signup Button');
  }
}
