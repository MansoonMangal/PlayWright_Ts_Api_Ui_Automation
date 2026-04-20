// Import from our custom fixtures — not directly from @playwright/test
// This gives us Page Objects (homePage, loginPage) automatically injected as parameters.
import { test } from '../../fixtures/page-fixtures';

test.describe('Automation Exercise UI Tests', () => {

  // No more beforeEach boilerplate! Page Objects are injected by the fixture.
  test('Test Case 1: Verify Home Page and UI Navigation', async ({ homePage, loginPage }) => {

    // Navigate to home page and verify
    await test.step('Navigate to Home Page', async () => {
      await homePage.goto();
      await homePage.verifyHomePageLoaded();
    });

    // Navigate to login page
    await test.step('Click on Login/Signup button', async () => {
      await homePage.navigateToLogin();
      await loginPage.verifyLoginPageLoaded();
    });

    // Attempt wrong login
    await test.step('Attempt login with invalid credentials', async () => {
      await loginPage.login('invalid@example.com', 'wrongpassword');
      await loginPage.verifyLoginError();
    });
  });
});
