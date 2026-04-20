import { Page, Locator, expect } from '@playwright/test';
import { logger } from '../../utils/logger';

export class BasePage {
  constructor(protected page: Page) {}

  /**
   * Navigates to a specific URL
   */
  async navigateTo(url: string) {
    logger.info(`Navigating to URL: ${url}`);
    await this.page.goto(url, { waitUntil: 'load' });
  }

  /**
   * Clicks on a locator and logs the action
   */
  async clickElement(locator: Locator, elementDescription: string = 'element') {
    logger.info(`Clicking on: ${elementDescription}`);
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  /**
   * Fills text in an input and logs the action
   */
  async fillText(locator: Locator, text: string, elementDescription: string = 'input') {
    logger.info(`Filling text '${text}' in: ${elementDescription}`);
    await locator.waitFor({ state: 'visible' });
    await locator.fill(text);
  }

  /**
   * Gets text content from a locator
   */
  async getText(locator: Locator, elementDescription: string = 'element'): Promise<string | null> {
    logger.info(`Getting text from: ${elementDescription}`);
    await locator.waitFor({ state: 'visible' });
    return locator.textContent();
  }
}
