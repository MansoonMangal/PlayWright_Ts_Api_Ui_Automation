# 🎭 PlayWright TypeScript — Hybrid API & UI Automation Framework

<div align="center">

[![Playwright Tests](https://github.com/MansoonMangal/PlayWright_Ts_Api_Ui_Automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/MansoonMangal/PlayWright_Ts_Api_Ui_Automation/actions/workflows/playwright.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Playwright](https://img.shields.io/badge/Playwright-1.59+-green?logo=playwright)
![Node.js](https://img.shields.io/badge/Node.js-20.x-brightgreen?logo=node.js)
![Allure](https://img.shields.io/badge/Reports-Allure-orange)
![License](https://img.shields.io/badge/License-ISC-lightgrey)

**A production-grade, hybrid test automation framework built with Playwright + TypeScript.**  
Covers both **REST API testing** and **End-to-End UI testing** for [AutomationExercise.com](https://automationexercise.com) — structured for scalability, maintainability, and CI/CD readiness.

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Project Structure](#-project-structure)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Setup & Installation](#-setup--installation)
- [Environment Configuration](#-environment-configuration)
- [Running Tests](#-running-tests)
- [Test Coverage](#-test-coverage)
- [Reporting](#-reporting)
- [CI/CD Integration](#-cicd-integration)
- [Design Decisions](#-design-decisions)
- [Contributing](#-contributing)

---

## 🔍 Overview

This framework is a **hybrid automation solution** that tests the [AutomationExercise.com](https://automationexercise.com) platform at two layers:

| Layer | Type | Tool |
|-------|------|------|
| **API** | REST API Testing | Playwright `APIRequestContext` |
| **UI** | End-to-End Testing | Playwright Browser Automation |

It follows industry-standard patterns including **Page Object Model (POM)**, **custom fixture injection**, **centralized test data management**, and **multi-environment support**.

---

## ✨ Key Features

- 🧩 **Hybrid Framework** — Single framework for both API and UI tests
- 🏗️ **Page Object Model** — Clean, reusable page abstractions for UI interactions
- 💉 **Custom Fixture Injection** — Page Objects auto-injected via Playwright fixtures (no boilerplate in test files)
- 🌍 **Multi-Environment Support** — Run against `dev`, `qa`, or `staging` with a single flag
- 🎲 **Dynamic Test Data** — `@faker-js/faker` generates fresh random user data on every run — no hardcoded values, no stale data conflicts
- 🛡️ **Centralized Constants** — All API endpoints and expected messages in one place
- 📊 **Dual Reporting** — HTML report (built-in) + Allure report with rich visualizations
- 🔁 **CI/CD Ready** — GitHub Actions workflow with scheduled daily runs
- 📸 **Failure Artifacts** — Automatic screenshots, videos, and traces on test failure
- 📝 **Structured Logging** — Winston-powered request/response logging via `ApiClient`

---

## 📁 Project Structure

```
MY PW_TS Project/
│
├── .github/
│   └── workflows/
│       └── playwright.yml          # GitHub Actions CI/CD pipeline
│
├── constants/
│   ├── api-endpoints.ts            # All API endpoint URLs (single source of truth)
│   └── messages.ts                 # Expected API response messages
│
├── core/
│   ├── api/
│   │   └── ApiClient.ts            # Wrapper around Playwright's APIRequestContext with logging
│   └── ui/
│       └── BasePage.ts             # Base class for all Page Objects (shared methods)
│
├── data/
│   └── user-factory.ts             # Faker-powered test data factories (API + UI users, payment)
│
├── fixtures/
│   └── page-fixtures.ts            # Custom Playwright fixtures — injects all Page Objects
│
├── pages/
│   ├── HomePage.ts                 # Home page interactions
│   ├── LoginPage.ts                # Login / Signup initiation page
│   ├── SignupPage.ts               # Account registration form
│   ├── ProductsPage.ts             # Products listing & add-to-cart
│   ├── CartPage.ts                 # Shopping cart page
│   ├── CheckoutPage.ts             # Order review & address verification
│   ├── PaymentPage.ts              # Payment details form
│   ├── AccountCreatedPage.ts       # Account creation confirmation
│   └── OrderPlacedPage.ts          # Order confirmation page
│
├── tests/
│   ├── api/
│   │   └── automation_exercise_api.spec.ts   # API test suite
│   └── ui/
│       ├── automation_exercise_ui.spec.ts    # UI smoke / sanity tests
│       └── e2e_checkout.spec.ts              # Full E2E purchase flow
│
├── utils/
│   └── logger.ts                   # Winston logger configuration
│
├── .env                            # Default environment variables (gitignored)
├── .env.qa                         # QA environment variables (gitignored)
├── .env.stg                        # Staging environment variables (gitignored)
├── .gitignore                      # Ignored files (node_modules, .env, reports, etc.)
├── playwright.config.ts            # Playwright configuration (reporters, browsers, env loading)
├── tsconfig.json                   # TypeScript compiler configuration
├── package.json                    # NPM scripts and dependencies
└── README.md                       # You are here 📍
```

---

## 🏛️ Architecture

```
                    ┌─────────────────────────────────────────┐
                    │          Test Specification Files        │
                    │   tests/api/*.spec.ts                   │
                    │   tests/ui/*.spec.ts                    │
                    └──────────────┬──────────────────────────┘
                                   │ imports
                    ┌──────────────▼──────────────────────────┐
                    │         Custom Fixtures Layer            │
                    │   fixtures/page-fixtures.ts             │
                    │   (auto-injects Page Objects)           │
                    └──────┬──────────────────┬───────────────┘
                           │                  │
           ┌───────────────▼────┐    ┌────────▼─────────────────┐
           │   API Layer        │    │   UI Layer (POM)         │
           │  core/api/         │    │  pages/*.ts              │
           │  ApiClient.ts      │    │  (extends BasePage)      │
           └───────────┬────────┘    └────────┬─────────────────┘
                       │                      │
           ┌───────────▼──────────────────────▼─────────────────┐
           │               Support Layer                        │
           │  constants/   data/          utils/               │
           │  (endpoints,  (user-factory, (logger)             │
           │   messages)    payments)                          │
           └────────────────────────────────────────────────────┘
                       │
           ┌───────────▼────────────────────────────────────────┐
           │           Environment Configuration                │
           │   .env / .env.qa / .env.stg                        │
           │   playwright.config.ts (loads env dynamically)    │
           └────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [Playwright](https://playwright.dev/) | `^1.59.1` | Browser automation + API testing |
| [TypeScript](https://www.typescriptlang.org/) | `^6.0.2` | Type safety and maintainability |
| [Node.js](https://nodejs.org/) | `20.x` | JavaScript runtime |
| [@faker-js/faker](https://fakerjs.dev/) | `^9.8.0` | Dynamic test data generation |
| [Allure Playwright](https://allurereport.org/) | `^3.7.1` | Rich test reporting |
| [dotenv](https://github.com/motdotla/dotenv) | `^17.4.2` | Environment variable management |
| [cross-env](https://github.com/kentcdodds/cross-env) | `^7.0.3` | Cross-platform env variable setting |
| [Winston](https://github.com/winstonjs/winston) | `^3.19.0` | Structured logging |

---

## ✅ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** `v20.x` or higher → [Download](https://nodejs.org/)
- **npm** `v9+` (comes with Node.js)
- **Git** → [Download](https://git-scm.com/)
- **Allure CLI** (optional, for Allure reports) → [Install Guide](https://allurereport.org/docs/install/)

Verify your setup:
```bash
node --version    # v20.x
npm --version     # 9.x+
git --version
```

---

## 🚀 Setup & Installation

### 1. Clone the Repository

```bash
git clone https://github.com/MansoonMangal/PlayWright_Ts_Api_Ui_Automation.git
cd PlayWright_Ts_Api_Ui_Automation
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Install Playwright Browsers

```bash
npx playwright install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root (see [Environment Configuration](#-environment-configuration)):

```bash
cp .env.example .env   # or create manually
```

---

## 🌍 Environment Configuration

The framework supports multiple environments via `.env` files. These files are **gitignored** to prevent committing secrets.

Create the appropriate `.env` file(s) in the project root:

### `.env` (Default / Dev)
```env
BASE_URL=https://automationexercise.com
API_BASE_URL=https://automationexercise.com
```

### `.env.qa` (QA Environment)
```env
BASE_URL=https://qa.automationexercise.com
API_BASE_URL=https://qa.automationexercise.com
```

### `.env.stg` (Staging Environment)
```env
BASE_URL=https://stg.automationexercise.com
API_BASE_URL=https://stg.automationexercise.com
```

> **⚠️ Security Note:** Never commit `.env` files. They are listed in `.gitignore`. Use GitHub Secrets for CI/CD environments.

---

## ▶️ Running Tests

### Run All Tests

```bash
npm test
# or
npx playwright test
```

### Run API Tests Only

```bash
npm run test:api
# or
npx playwright test tests/api
```

### Run UI Tests Only (Headed / Visual)

```bash
npm run test:ui
# or
npx playwright test tests/ui --project=chromium --headed
```

### Run Against a Specific Environment

```bash
# QA environment
npm run test:qa

# Staging environment
npm run test:stg
```

### Run a Specific Test File

```bash
npx playwright test tests/api/automation_exercise_api.spec.ts
npx playwright test tests/ui/e2e_checkout.spec.ts
```

### Run Tests Matching a Name

```bash
npx playwright test -g "End-To-End Purchase Flow"
npx playwright test -g "User Account Lifecycle Tests"
```

### Run in Debug Mode

```bash
npx playwright test --debug
```

### Run with Playwright UI Mode (Interactive)

```bash
npx playwright test --ui
```

---

## 🧪 Test Coverage

### API Tests (`tests/api/automation_exercise_api.spec.ts`)

| # | Test Name | Endpoint | Method |
|---|-----------|----------|--------|
| 1 | Get All Products List | `/api/productsList` | GET |
| 2 | POST To All Products List (405 validation) | `/api/productsList` | POST |
| 3 | Create/Register User Account | `/api/createAccount` | POST |
| 4 | Verify Login with valid credentials | `/api/verifyLogin` | POST |
| 5 | Get User Account Detail by Email | `/api/getUserDetailByEmail` | GET |
| 6 | Update User Account | `/api/updateAccount` | PUT |
| 7 | Delete User Account | `/api/deleteAccount` | DELETE |

> **Note:** The `automationexercise.com` API always returns HTTP `200`, even for errors.  
> All meaningful assertions are on `body.responseCode` (the business-level status code).

### UI Tests (`tests/ui/`)

| File | Scenario |
|------|----------|
| `automation_exercise_ui.spec.ts` | Smoke / sanity checks on core UI pages |
| `e2e_checkout.spec.ts` | Full E2E: Signup → Browse → Add to Cart → Checkout → Payment → Order Confirmation |

#### E2E Checkout Flow Steps:
1. Launch browser & verify homepage loaded
2. Navigate to Signup/Login & initiate signup
3. Fill account registration form & create account
4. Verify Account Created confirmation
5. Browse products & add first product to cart
6. Verify cart has items & proceed to checkout
7. Verify address details & place order
8. Enter payment details & confirm
9. Verify order placed successfully ✅

---

## 📊 Reporting

### Playwright HTML Report

Artifacts are uploaded to GitHub Actions on every run. You can download the `playwright-report` from the **Actions** tab.

### Allure Report (Live on GitHub)

The Allure report is automatically generated and published to **GitHub Pages** on every run.

- **URL**: `https://MansoonMangal.github.io/PlayWright_Ts_Api_Ui_Automation/`

> **Note:** If the link doesn't work immediately after the first run, ensure **GitHub Pages** is enabled in your repository settings and set to deploy from the `gh-pages` branch.

### Local Reporting
```bash
# Serve live Allure report (auto-opens browser)
npm run allure
```

Generate a static Allure report:

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

> **Note:** Install Allure CLI globally first: `npm install -g allure-commandline`

---

## ⚙️ CI/CD Integration

The framework includes a **GitHub Actions** workflow (`.github/workflows/playwright.yml`) that:

- ✅ Triggers on every **push** to `main` / `master`
- ✅ Triggers on every **pull request** to `main` / `master`
- ✅ Runs on a **daily schedule** (midnight UTC) via cron
- ✅ Uses **Node.js 20** on `ubuntu-latest`
- ✅ Uploads **Playwright HTML report** as a build artifact (retained 30 days)
- ✅ Auto-retries flaky tests 2 times in CI

**Workflow file:** [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)

```yaml
on:
  push:
    branches: [ main, master ]
  pull_request:
    branches: [ main, master ]
  schedule:
    - cron: '0 0 * * *'   # Daily at midnight UTC
```

---

## 💡 Design Decisions

### Why `body.responseCode` instead of `response.status()`?

The `automationexercise.com` API is a non-standard learning platform that **always returns HTTP 200** for every request, including errors and unsupported methods. Asserting `response.status() === 200` would never fail, giving a false sense of security.

✅ We assert `body.responseCode` (the business-level code in the JSON body) which accurately reflects the operation outcome (`200`, `201`, `405`, etc.).

### Why `test.describe.serial()` for User Lifecycle Tests?

The user lifecycle tests (Create → Login → Get → Update → Delete) are **intentionally sequential** — each test depends on the state set up by the previous one. `serial()` ensures they run in order, one at a time.

### Why Custom Fixtures?

Without custom fixtures, every test file would manually instantiate Page Objects:
```typescript
// ❌ Without fixtures — boilerplate in every test
const homePage = new HomePage(page);
const loginPage = new LoginPage(page);
```

With `fixtures/page-fixtures.ts`, Page Objects are **auto-injected**:
```typescript
// ✅ With fixtures — clean, declarative test code
test('my test', async ({ homePage, loginPage }) => { ... });
```

### Why `@faker-js/faker`?

Hardcoded test data causes:
- `"Email already exists"` failures on re-runs
- Tests depending on specific data state in the database
- Stale, brittle test suites

Faker generates fresh, random, realistic data on every test run — ensuring isolation and repeatability.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

**Commit Message Convention (Conventional Commits):**
```
feat:     New feature
fix:      Bug fix
test:     Adding/updating tests
refactor: Code refactoring
docs:     Documentation changes
ci:       CI/CD changes
chore:    Build or tooling changes
```

---

## 📄 License

This project is licensed under the **ISC License**.

---

<div align="center">

Built with ❤️ using [Playwright](https://playwright.dev/) + [TypeScript](https://www.typescriptlang.org/)

**[⬆ Back to Top](#-playwright-typescript--hybrid-api--ui-automation-framework)**

</div>
