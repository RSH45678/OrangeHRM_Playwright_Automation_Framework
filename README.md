# OrangeHRM Playwright Automation Framework

## Project Overview
This project is an end-to-end test automation framework developed for the OrangeHRM application using Playwright with TypeScript.
The framework follows the Page Object Model (POM) design pattern and implements custom fixtures, reusable methods, storage-state authentication, centralized test data management and automated reporting.
The objective of this project is to build a scalable, maintainable and reusable automation framework following industry-standard testing practices.

## Technologies Used
- Playwright
- TypeScript
- Node.js
- Visual Studio Code
- Git and GitHub
- Allure Reporting
- Jenkins (CI/CD integration – after configuration)

## Framework Features
- Page Object Model (POM)
- Custom Fixtures
- Storage State Authentication
- Reusable Common Methods
- Centralized Test Data Management using JSON
- Logging Utility
- Playwright HTML Reporting
- Allure Reporting
- Screenshots, Videos and Traces for failure analysis

## Modules Automated
- Login
- Dashboard
- Leave
- Buzz
- Directory

## Project Structure
Refer to the screenshots below.

### Framework Structure
![Project Structure](Screenshots/project-structure1.png)
![Project Structure](Screenshots/project-structure2.png)

### Test Execution
![Test Execution](Screenshots/test-execution.png)

### Playwright HTML Report
![Playwright Report](Screenshots/playwright-report.png)

### Allure Report
![Allure Report](Screenshots/allure-report.png)

## Installation and Execution

### 1. Clone Repository
```bash
git clone https://github.com/RSH45678/OrangeHRM_Playwright_Automation_Framework.git
```

### 2. Navigate to Project
```bash
cd OrangeHRM_FrameworkPlaywright
```

### 3. Install Dependencies
```bash
npm ci
```

### 4. Configure Environment Variables
Create a `.env` file using `.env.example` and provide your own test credentials.

### 5. Install Playwright Browsers
```bash
npx playwright install chromium
```

### 6. Execute Test Cases
```bash
npx playwright test
```

## Generate Reports

### Playwright HTML Report
```bash
npx playwright show-report
```

### Allure Report
```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

## Author
QA Automation Testing Project – Personal Learning and Practice Project.
