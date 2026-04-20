import { test as base, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';
import { AccountCreatedPage } from '../pages/AccountCreatedPage';
import { OrderPlacedPage } from '../pages/OrderPlacedPage';

/**
 * Type definition for all available custom fixtures.
 * Add new Page Objects here as the framework grows.
 */
type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
  accountCreatedPage: AccountCreatedPage;
  orderPlacedPage: OrderPlacedPage;
};

/**
 * Extended Playwright `test` instance with all Page Object fixtures pre-wired.
 *
 * Usage in a spec file:
 *   import { test, expect } from '../../fixtures/page-fixtures';
 *
 *   test('My Test', async ({ homePage, loginPage }) => {
 *     await homePage.goto();
 *     // ...
 *   });
 */
export const test = base.extend<PageFixtures>({
  homePage: async ({ page }: { page: Page }, use: (fixture: HomePage) => Promise<void>) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }: { page: Page }, use: (fixture: LoginPage) => Promise<void>) => {
    await use(new LoginPage(page));
  },
  signupPage: async ({ page }: { page: Page }, use: (fixture: SignupPage) => Promise<void>) => {
    await use(new SignupPage(page));
  },
  productsPage: async ({ page }: { page: Page }, use: (fixture: ProductsPage) => Promise<void>) => {
    await use(new ProductsPage(page));
  },
  cartPage: async ({ page }: { page: Page }, use: (fixture: CartPage) => Promise<void>) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }: { page: Page }, use: (fixture: CheckoutPage) => Promise<void>) => {
    await use(new CheckoutPage(page));
  },
  paymentPage: async ({ page }: { page: Page }, use: (fixture: PaymentPage) => Promise<void>) => {
    await use(new PaymentPage(page));
  },
  accountCreatedPage: async ({ page }: { page: Page }, use: (fixture: AccountCreatedPage) => Promise<void>) => {
    await use(new AccountCreatedPage(page));
  },
  orderPlacedPage: async ({ page }: { page: Page }, use: (fixture: OrderPlacedPage) => Promise<void>) => {
    await use(new OrderPlacedPage(page));
  },
});

// Re-export `expect` so test files only need one import
export { expect } from '@playwright/test';
