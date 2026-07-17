# Playwright 101 Certification Coding Assignment

This repository contains the completed coding assignment for the Playwright 101 certification. The automation suite executes three distinct test scenarios on the TestMu AI Selenium Playground, running them in parallel across different browser and OS configurations on the TestMu AI cloud platform.

## 📂 Folder Structure

```text
playwright/
├── .env                   # Environment secrets for TestMu AI credentials (ignored)
├── .gitignore             # Git ignore file for secrets and reports
├── package.json           # Scripts and project dependencies
├── playwright.config.ts   # Local & remote parallel grid execution settings
├── README.md              # Project documentation and structure (this file)
└── tests/
    └── assignment.spec.ts # Complete test specifications for Scenario 1, 2, & 3
```

---

## 📝 File Descriptions

*   **`tests/assignment.spec.ts`**: Implements Scenario 1 (Simple Form Demo), Scenario 2 (Drag & Drop Sliders using standard range filling), and Scenario 3 (Input Form Submit with HTML5 validation checks and dropdown selection).
*   **`playwright.config.ts`**: Configures multi-browser execution with remote grid capabilities (video, screenshots, console logs, network logs) for Chrome on Windows 10 and Firefox on macOS Sonoma.
*   **`.env`**: Stores credentials securely for remote connection.
*   **`.gitignore`**: Prevents credentials and massive report folders from being committed.

---

## 🚀 Execution Commands

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally (Headless Chromium)
```bash
npm run test:local
```

### 3. Run on TestMu AI Cloud Grid (Parallel Execution)
Ensure your `.env` contains your `LT_USERNAME` and `LT_ACCESS_KEY` credentials, then run:
```bash
npm test
```
