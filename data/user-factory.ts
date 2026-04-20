import { faker } from '@faker-js/faker';

/**
 * Represents the shape of a test user payload
 * used in API requests for account creation/updates.
 */
export interface TestUser {
  name: string;
  email: string;
  password: string;
  title: string;
  birth_date: string;
  birth_month: string;
  birth_year: string;
  firstname: string;
  lastname: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  zipcode: string;
  state: string;
  city: string;
  mobile_number: string;
}

/**
 * Represents the shape of a UI test user payload
 * used in UI signup forms (matches SignupPage.fillSignupForm field names).
 */
export interface UITestUser {
  name: string;
  email: string;
  password: string;
  day: string;
  month: string;
  year: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
}

/**
 * Represents payment card details used in the checkout flow.
 */
export interface PaymentDetails {
  nameOnCard: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

/**
 * Generates a fresh, randomized API test user object on every call.
 * Uses @faker-js/faker to produce realistic, unique data.
 *
 * Usage:
 *   import { generateTestUser } from '../../data/user-factory';
 *   const testUser = generateTestUser();
 */
export const generateTestUser = (): TestUser => {
  const firstName = faker.person.firstName('male');
  const lastName = faker.person.lastName();

  return {
    name: `${firstName} ${lastName}`,
    email: faker.internet.email({ firstName, lastName, provider: 'automation.com' }).toLowerCase(),
    password: faker.internet.password({ length: 12, memorable: false }) + 'A1!',
    title: 'Mr',
    birth_date: String(faker.number.int({ min: 1, max: 28 })),
    birth_month: faker.date.month(),
    birth_year: String(faker.number.int({ min: 1970, max: 2000 })),
    firstname: firstName,
    lastname: lastName,
    company: faker.company.name(),
    address1: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    country: 'United States',
    zipcode: faker.location.zipCode('#####'),
    state: faker.location.state(),
    city: faker.location.city(),
    mobile_number: faker.phone.number({ style: 'national' }).replace(/\D/g, ''),
  };
};

/**
 * Generates a fresh, randomized UI test user object on every call.
 * Field names match what SignupPage.fillSignupForm() expects.
 *
 * Usage:
 *   import { generateUITestUser } from '../../data/user-factory';
 *   const testUser = generateUITestUser();
 */
export const generateUITestUser = (): UITestUser => {
  const firstName = faker.person.firstName('male');
  const lastName = faker.person.lastName();

  return {
    name: `${firstName} ${lastName}`,
    email: faker.internet.email({ firstName, lastName, provider: 'automation.com' }).toLowerCase(),
    password: faker.internet.password({ length: 12, memorable: false }) + 'A1!',
    day: String(faker.number.int({ min: 1, max: 28 })),
    month: String(faker.number.int({ min: 1, max: 12 })),
    year: String(faker.number.int({ min: 1970, max: 2000 })),
    firstName,
    lastName,
    company: faker.company.name(),
    address: faker.location.streetAddress(),
    country: 'United States',
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: faker.location.zipCode('#####'),
    mobile: faker.phone.number({ style: 'national' }).replace(/\D/g, ''),
  };
};

/**
 * Generates static-but-realistic payment card details.
 * Uses a standard test card number (4111...) safe for sandbox environments.
 *
 * Usage:
 *   import { generatePaymentDetails } from '../../data/user-factory';
 *   const payment = generatePaymentDetails();
 */
export const generatePaymentDetails = (): PaymentDetails => ({
  nameOnCard: faker.person.fullName(),
  cardNumber: '4111111111111111',
  cvc: String(faker.number.int({ min: 100, max: 999 })),
  expiryMonth: String(faker.number.int({ min: 1, max: 12 })).padStart(2, '0'),
  expiryYear: String(faker.number.int({ min: 2026, max: 2030 })),
});
