# QA Portfolio — Online Store Web Application

## Project Overview

This repository contains a QA portfolio for an online
store web application developed as part of a diploma project.

The application is built with React and includes user
authentication, product management, and a product catalog.

The goal of this portfolio is to demonstrate practical
QA skills in manual testing, UI test automation,
API testing, test documentation, defect reporting,
and continuous integration.

UI test automation is implemented using Playwright
and TypeScript with the Page Object Model (POM)
design pattern.

## Project Highlights

| Metric                        | Value |
| ----------------------------- | ----: |
| Manual Test Cases             |    38 |
| Automated UI Test Cases       |    38 |
| Supported Browsers            |     3 |
| Configured UI Test Executions |   114 |
| API Test Cases                |    12 |
| Documented Defects            |     7 |
| Defects Tracked in Jira       |     3 |

## Live Demo

[Open the application](https://qa-portfolio-five-roan.vercel.app/)

## Technology Stack

| Technology        | Purpose                 |
| ----------------- | ----------------------- |
| Playwright        | UI Test Automation      |
| TypeScript        | Automation Development  |
| Page Object Model | Automation Architecture |
| Postman           | API Testing             |
| Jira              | Defect Tracking         |
| Git & GitHub      | Version Control         |
| GitHub Actions    | Continuous Integration  |
| React             | Application Under Test  |

## Application Scope

The following functionality was tested:

- User Login
- User Logout
- Access to protected pages
- Product creation
- Product editing
- Product deletion
- Product catalog
- Product card information
- Product quantity and price validation

## UI Test Automation

Automated UI tests are implemented using Playwright
and TypeScript.

### Automation Features

- Page Object Model (POM)
- Custom Playwright fixtures
- Reusable test data
- Positive and negative test scenarios
- Boundary value analysis
- Automated test data cleanup
- Cross-browser testing
- Expected failures for known defects
- HTML test reports
- Playwright Trace Viewer
- Continuous Integration with GitHub Actions

### Automated Test Coverage

| Area                     | Automated Tests |
| ------------------------ | --------------: |
| Login and Authentication |              14 |
| Product Creation         |              10 |
| Product Editing          |               9 |
| Product Deletion         |               1 |
| Product Catalog          |               4 |
| **Total**                |          **38** |

Tests are configured to run across three browsers:

- Chromium
- Firefox
- WebKit

The complete test suite includes 114 test executions
across all three browsers.

### Automation Architecture

The automation framework follows the Page Object
Model design pattern.

- Page Objects encapsulate locators and reusable
  UI interactions.
- Custom fixtures provide authenticated browser
  pages and Page Object instances.
- Test data is maintained separately from test logic.
- Test specifications are organized by functionality.
- Test hooks are used to clean up created products.

### Known Defects and Expected Failures

Seven automated test cases are marked as expected
failures using Playwright's `test.fail()` annotation.

These tests cover documented application defects
(BUG-001 through BUG-007).

The tests validate expected application behavior
and help detect when known defects are fixed.

## Installation and Test Execution

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
git clone https://github.com/kyrylo-shkarupylo/qa-portfolio.git
cd qa-portfolio/automation
npm ci
npx playwright install
```

### Run All Tests

```bash
npx playwright test
```

### Run Tests in Chromium

```bash
npx playwright test --project=chromium
```

### Run Login Tests

```bash
npx playwright test tests/login.spec.ts
```

### Run Product Tests

```bash
npx playwright test tests/products
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Open HTML Report

```bash
npx playwright show-report
```

## Continuous Integration — GitHub Actions

GitHub Actions is used to execute automated UI tests
in a CI environment.

The Playwright configuration includes:

- Cross-browser test execution
- Two retries for failed tests in CI
- Sequential execution in CI
- HTML test reporting
- Trace collection on the first retry
- Protection against accidentally committed test.only

## Manual Testing

### Test Cases and Results

A total of **38 test cases** were created and executed.

| Area                     | Test Cases | Passed | Failed |
| ------------------------ | ---------: | -----: | -----: |
| Login and Authentication |         14 |     13 |      1 |
| Product Creation         |         10 |      7 |      3 |
| Product Editing          |          9 |      6 |      3 |
| Product Deletion         |          1 |      1 |      0 |
| Product Catalog          |          4 |      4 |      0 |
| **Total**                |     **38** | **31** |  **7** |

A total of 7 defects were identified during testing
and documented in the bug reports.

Test cases:

- [Login Test Cases](test-cases/login-test-cases.md)
- [Product Test Cases](test-cases/product-test-cases.md)

## Bug Reports

A total of **7 defects** were identified during testing.

- [BUG-001 — Login with three whitespace characters](bug-reports/BUG-001-login-whitespace.md)
- [BUG-002 — Add product with negative Quantity](bug-reports/BUG-002-negative-quantity.md)
- [BUG-003 — Add product with negative Price](bug-reports/BUG-003-negative-price.md)
- [BUG-004 — Add product with decimal Quantity](bug-reports/BUG-004-decimal-quantity.md)
- [BUG-005 — Edit product with negative Quantity](bug-reports/BUG-005-edit-negative-quantity.md)
- [BUG-006 — Edit product with negative Price](bug-reports/BUG-006-edit-negative-price.md)
- [BUG-007 — Edit product with decimal Quantity](bug-reports/BUG-007-edit-decimal-quantity.md)

Each bug report contains:

- Steps to Reproduce
- Expected Result
- Actual Result
- Severity
- Priority
- Evidence

## Jira — Defect Tracking

Jira was used to track defects found during testing of the Online Store application.

Three defects were documented in Jira:

| Bug     | Area        | Severity | Retest |
| ------- | ----------- | -------- | ------ |
| BUG-001 | Login       | Medium   | Failed |
| BUG-002 | Add Product | Medium   | Failed |
| BUG-003 | Add Product | Medium   | Failed |

The defects were moved through the Jira workflow and retested after the reported fixes. All three defects remained reproducible during retest.

### Jira Evidence

[BUG-001](./evidence/jira/BUG-001/)
[BUG-002](./evidence/jira/BUG-002/)
[BUG-003](./evidence/jira/BUG-003/)

## Open Questions

Some business rules are not explicitly defined in the application requirements.

- [Open Questions](open-questions/open-questions.md)

Current open questions:

- Should Quantity = 0 be allowed?
- Should Price = 0 be allowed?

## API Testing — Postman

API testing was performed using **Postman**.

The following API functionality was tested:

### Authentication

- Login with valid credentials
- Login with invalid credentials
- Get authenticated user profile
- Logout

### Products

- Get products
- Create product with valid data
- Update product with valid data
- Delete product
- Create product with negative quantity
- Create product with negative price
- Create product with decimal quantity
- Update product with negative quantity

### API Test Results

| Test                               | Result |
| ---------------------------------- | ------ |
| Login — valid credentials          | Passed |
| Login — invalid credentials        | Passed |
| Profile — authenticated user       | Passed |
| Logout                             | Passed |
| Get products                       | Passed |
| Create product — valid data        | Passed |
| Update product — valid data        | Passed |
| Delete product                     | Passed |
| Create product — negative quantity | Failed |
| Create product — negative price    | Failed |
| Create product — decimal quantity  | Failed |
| Update product — negative quantity | Failed |

**Total: 12 API test cases — 8 passed, 4 failed.**

### Key Findings

The API accepts product values that should be rejected by validation:

- Negative quantity is accepted.
- Negative price is accepted.
- Decimal quantity is accepted.
- Negative quantity can be saved when updating an existing product.

### Postman Collection

- [Online Store API — Postman Collection](api-testing/postman/Online-Store-API.postman_collection.json)
- [API Testing Documentation](api-testing/postman/README.md)

### API Testing Evidence

- [Login — Valid Credentials](api-testing/postman/screenshots/login-valid.png)
- [Login — Invalid Credentials](api-testing/postman/screenshots/login-invalid.png)
- [Get Products](api-testing/postman/screenshots/get-products.png)
- [Create Product — Valid Data](api-testing/postman/screenshots/create-valid.png)
- [Create Product — Negative Quantity](api-testing/postman/screenshots/negative-quantity.png)

## Evidence

Screenshots and other testing evidence are stored in the `evidence` directory.

Evidence includes:

- UI screenshots
- Network requests
- Server responses
- Results of invalid input testing

## Testing Approach

The following testing techniques were used:

- Functional Testing
- Positive Testing
- Negative Testing
- Boundary Value Analysis
- Input Validation Testing
- Authentication Testing
- API Testing
- Regression Testing
- UI Test Automation
- Cross-Browser Testing

## Project Structure

```text
qa-portfolio/
│
├── .github/
│   └── workflows/
│
├── automation/
│   ├── fixtures/
│   │   ├── auth.fixture.ts
│   │   └── product.fixture.ts
│   │
│   ├── pages/
│   │   ├── login.page.ts
│   │   ├── product.page.ts
│   │   └── preview.page.ts
│   │
│   ├── test-data/
│   │   └── product.data.ts
│   │
│   ├── tests/
│   │   ├── login.spec.ts
│   │   └── products/
│   │       ├── product-add.spec.ts
│   │       ├── product-edit.spec.ts
│   │       ├── product-delete.spec.ts
│   │       └── product-preview.spec.ts
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── playwright.config.ts
│
├── test-cases/
│   ├── login-test-cases.md
│   └── product-test-cases.md
│
├── bug-reports/
│   ├── BUG-001-login-whitespace.md
│   ├── BUG-002-negative-quantity.md
│   ├── BUG-003-negative-price.md
│   ├── BUG-004-decimal-quantity.md
│   ├── BUG-005-edit-negative-quantity.md
│   ├── BUG-006-edit-negative-price.md
│   └── BUG-007-edit-decimal-quantity.md
│
├── open-questions/
│   └── open-questions.md
│
├── evidence/
│   ├── BUG-001/
│   ├── BUG-002/
│   ├── BUG-003/
│   ├── BUG-004/
│   ├── BUG-005/
│   ├── BUG-006/
│   ├── BUG-007/
│   └── jira/
│       ├── BUG-001/
│       ├── BUG-002/
│       └── BUG-003/
│
├── api-testing/
│   └── postman/
│       ├── README.md
│       ├── Online-Store-API.postman_collection.json
│       └── screenshots/
│           ├── login-valid.png
│           ├── login-invalid.png
│           ├── get-products.png
│           ├── create-valid.png
│           └── negative-quantity.png
│
└── README.md
```
