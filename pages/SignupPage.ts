import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../core/ui/BasePage';

export class SignupPage extends BasePage {
  private readonly titleRadioButton: Locator;
  private readonly passwordInput: Locator;
  private readonly daysDropdown: Locator;
  private readonly monthsDropdown: Locator;
  private readonly yearsDropdown: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly companyInput: Locator;
  private readonly addressInput: Locator;
  private readonly countryDropdown: Locator;
  private readonly stateInput: Locator;
  private readonly cityInput: Locator;
  private readonly zipcodeInput: Locator;
  private readonly mobileInput: Locator;
  private readonly createAccountBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.titleRadioButton = page.locator('#id_gender1'); // Mr.
    this.passwordInput = page.locator('#password');
    this.daysDropdown = page.locator('#days');
    this.monthsDropdown = page.locator('#months');
    this.yearsDropdown = page.locator('#years');
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.companyInput = page.locator('#company');
    this.addressInput = page.locator('#address1');
    this.countryDropdown = page.locator('#country');
    this.stateInput = page.locator('#state');
    this.cityInput = page.locator('#city');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileInput = page.locator('#mobile_number');
    this.createAccountBtn = page.locator('button[data-qa="create-account"]');
  }

  async verifyPageLoaded() {
    await expect(this.createAccountBtn).toBeVisible();
  }

  async fillSignupForm(details: any) {
    await this.clickElement(this.titleRadioButton, 'Title Mr.');
    await this.fillText(this.passwordInput, details.password, 'Password');
    
    await this.daysDropdown.selectOption(details.day);
    await this.monthsDropdown.selectOption(details.month);
    await this.yearsDropdown.selectOption(details.year);

    await this.fillText(this.firstNameInput, details.firstName, 'First Name');
    await this.fillText(this.lastNameInput, details.lastName, 'Last Name');
    await this.fillText(this.companyInput, details.company, 'Company');
    await this.fillText(this.addressInput, details.address, 'Address');
    await this.countryDropdown.selectOption(details.country);
    await this.fillText(this.stateInput, details.state, 'State');
    await this.fillText(this.cityInput, details.city, 'City');
    await this.fillText(this.zipcodeInput, details.zipcode, 'Zipcode');
    await this.fillText(this.mobileInput, details.mobile, 'Mobile Number');
  }

  async clickCreateAccount() {
    await this.clickElement(this.createAccountBtn, 'Create Account Button');
  }
}
