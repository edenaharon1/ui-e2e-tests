# Playwright Automation Assessment - Part 1

This repository demonstrates a web automation script using the Playwright library in a Node.js environment to test a dynamic registration flow.

## Overview
The objective of this project is to automate an end-to-end user flow on a target landing page, ensuring input validation, interaction with form elements, and successful submission handling.

### Automated Flow Scope
* Form Interaction: Automatically populates user data into the Name, Email, Phone, Company, and Website fields.
* Drop-down Selection: Dynamically updates the Number of Employees selection from the default '1-10' to '51-500'.
* Visual Testing: Captures and saves a full-page screenshot of the form immediately before submission.
* Submission Handling: Triggers the form submission by clicking the "Request a call back" button.
* State Verification: Validates successful redirection by logging a confirmation message to the console upon reaching the "Thank You" page.

---

## Tech Stack
* Runtime Environment: Node.js
* Automation Library: Playwright
* Target Test Site: https://test.netlify.app/

---

## Installation and Setup

Follow these steps to run the automation script locally on your machine:

1. Prerequisites:
Ensure you have Node.js installed.

2. Clone the Repository:
git clone <repository-url>
cd <repository-folder-name>

3. Install Dependencies:
npm install
npx playwright install

4. Run the Automation Script:
node index.js

---
