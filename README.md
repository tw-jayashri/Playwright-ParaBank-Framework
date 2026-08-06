# 🏦 Playwright ParaBank Automation Framework

An end-to-end UI automation framework built using **Playwright** and **JavaScript** for the **ParaBank Demo Banking Application**. This project follows the **Page Object Model (POM)** design pattern and demonstrates scalable test automation practices used in real-world QA projects.

---

## 🚀 Tech Stack

- Playwright
- JavaScript (ES6+)
- Playwright Test Runner
- Page Object Model (POM)
- JSON (Test Data)
- Git & GitHub
- GitHub Actions (CI/CD)
- HTML Reports

---

## 📌 Application Under Test

**ParaBank Demo**

https://parabank.parasoft.com/parabank/

---

## 📂 Project Structure

```
Playwright-ParaBank-Framework
│
├── api
├── fixtures
├── pages
├── reports
├── screenshots
├── test-data
├── tests
├── utils
├── videos
├── package.json
├── playwright.config.js
└── README.md
```

---

## ✅ Features

- Page Object Model (POM)
- End-to-End UI Automation
- Data-Driven Testing using JSON
- Reusable Page Objects
- Playwright Fixtures
- Cross Browser Execution
- HTML Reports
- Screenshots on Failure
- Video Recording on Failure
- Trace Viewer
- GitHub Actions CI/CD
- Easy Maintenance and Scalability

---

## 📋 Test Modules

- User Registration
- Login
- Account Overview
- Open New Account
- Transfer Funds
- Bill Payment
- Find Transactions
- Request Loan
- Update Contact Information
- Logout

---

## 🧪 Test Scenarios

### Login

- Valid Login
- Invalid Username
- Invalid Password
- Empty Username
- Empty Password
- Logout

### Account

- Verify Account Overview
- Verify Account Balance
- Open New Account

### Transfer Funds

- Successful Transfer
- Invalid Amount
- Verify Transfer Confirmation

### Bill Payment

- Successful Bill Payment
- Mandatory Field Validation
- Invalid Data Validation

### Transactions

- Search by Date
- Search by Amount
- Search by Transaction ID

### Loan

- Apply for Loan
- Loan Approval Validation

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/<your-github-username>/Playwright-ParaBank-Framework.git
```

Go to the project folder

```bash
cd Playwright-ParaBank-Framework
```

Install dependencies

```bash
npm install
```

Install Playwright browsers

```bash
npx playwright install
```

---

## ▶️ Run Tests

Run all tests

```bash
npx playwright test
```

Run a specific test

```bash
npx playwright test tests/login.spec.js
```

Run in headed mode

```bash
npx playwright test --headed
```

Run only Chromium

```bash
npx playwright test --project=chromium
```

---

## 📊 View HTML Report

```bash
npx playwright show-report
```

---

## 📸 Reporting

The framework automatically generates:

- HTML Report
- Screenshots (on failure)
- Videos (on failure)
- Trace Files (on failure)

---

## 🔄 Continuous Integration

GitHub Actions is configured to:

- Run tests automatically on every push
- Execute tests on pull requests
- Generate Playwright HTML Reports
- Upload test artifacts

---

## 📈 Future Enhancements

- API Automation using Playwright APIRequestContext
- Environment Configuration
- Faker.js Test Data Generation
- Database Validation
- Jenkins Pipeline
- Docker Integration
- Allure Reports
- Parallel Execution Optimization

---

## 👩‍💻 Author

**Jayashri T**

QA Automation Engineer

### Skills

- Playwright
- JavaScript
- Manual Testing
- API Testing
- SQL
- Agile Scrum
- GitHub Actions
- Page Object Model (POM)

---

## ⭐ Project Purpose

This project was developed to demonstrate a production-style Playwright automation framework for banking domain web applications. It showcases industry best practices for maintainable, reusable, and scalable test automation and serves as a portfolio project for QA Automation roles.
