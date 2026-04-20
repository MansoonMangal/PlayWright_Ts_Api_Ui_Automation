import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../core/ui/BasePage';

export class PaymentPage extends BasePage {
  private readonly nameOnCardInput: Locator;
  private readonly cardNumberInput: Locator;
  private readonly cvcInput: Locator;
  private readonly expiryMonthInput: Locator;
  private readonly expiryYearInput: Locator;
  private readonly payConfirmBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.nameOnCardInput = page.locator('input[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('input[data-qa="card-number"]');
    this.cvcInput = page.locator('input[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('input[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('input[data-qa="expiry-year"]');
    this.payConfirmBtn = page.locator('button[data-qa="pay-button"]');
  }

  async fillPaymentDetails(details: any) {
    await this.fillText(this.nameOnCardInput, details.nameOnCard, 'Name on Card');
    await this.fillText(this.cardNumberInput, details.cardNumber, 'Card Number');
    await this.fillText(this.cvcInput, details.cvc, 'CVC');
    await this.fillText(this.expiryMonthInput, details.expiryMonth, 'Expiry Month');
    await this.fillText(this.expiryYearInput, details.expiryYear, 'Expiry Year');
  }

  async submitPayment() {
    await this.clickElement(this.payConfirmBtn, 'Pay and Confirm button');
  }
}
