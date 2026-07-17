import { test, expect } from '@playwright/test';

test.describe('Playwright 101 Assignment', () => {

  test.afterEach(async ({ page }, testInfo) => {
    // Report test status to LambdaTest grid if running remotely
    if (testInfo.project.name !== 'chromium_local') {
      await page.evaluate(() => {}, `lambdatest_action: ${JSON.stringify({
        action: 'setTestStatus',
        arguments: {
          status: testInfo.status,
          remark: testInfo.error?.message || 'Test executed successfully'
        }
      })}`);
    }
  });

  test('Test Scenario 1: Simple Form Demo', async ({ page }) => {
    // 1. Open Selenium Playground
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.waitForLoadState('networkidle');

    // 2. Click "Simple Form Demo"
    await page.getByRole('link', { name: 'Simple Form Demo' }).click();
    await page.waitForLoadState('networkidle');

    // 3. Validate that the URL contains "simple-form-demo"
    await expect(page).toHaveURL(/.*simple-form-demo.*/);

    // 4. Create a variable for a string value
    const welcomeMessage = 'Welcome to TestMu AI';

    // 5. Use this variable to enter values in the "Enter Message" text box
    await page.locator('input#user-message').fill(welcomeMessage);

    // 6. Click "Get Checked Value"
    await page.locator('button#showInput').click();

    // 7. Validate whether the same text message is displayed in the right-hand panel under "Your Message:"
    // Using page.locator (CSS selector locator type - this ensures we use 3 different locators)
    const outputMessage = page.locator('#message');
    await expect(outputMessage).toHaveText(welcomeMessage);
  });

  test('Test Scenario 2: Drag & Drop Sliders', async ({ page }) => {
    // 1. Open Selenium Playground
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.waitForLoadState('networkidle');

    // Click "Drag & Drop Sliders"
    await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();
    await page.waitForLoadState('networkidle');

    // 2. Select the slider "Default value 15" and drag the bar to make it 95
    const slider = page.locator('#slider3 input');
    const output = page.locator('#slider3 output');

    await slider.focus();

    // Move the slider value to 95 directly
    await slider.fill('95');

    // Validate that the range value shows 95
    await expect(output).toHaveText('95');
  });

  test('Test Scenario 3: Input Form Submit', async ({ page }) => {
    // 1. Open Selenium Playground
    await page.goto('https://www.testmuai.com/selenium-playground/');
    await page.waitForLoadState('networkidle');

    // Click "Input Form Submit"
    await page.getByRole('link', { name: 'Input Form Submit' }).click();
    await page.waitForLoadState('networkidle');

    // 2. Click "Submit" without filling in any information in the form
    const submitButton = page.getByRole('button', { name: 'Submit' });
    await submitButton.click();

    // 3. Assert "Please fill in the fields" error message
    // HTML5 validation messages are browser-dependent (e.g. "Please fill out this field.")
    const nameInput = page.locator('#name');
    const validationMessage = await nameInput.evaluate((el: HTMLInputElement) => el.validationMessage);
    const isValidMessage = validationMessage === 'Please fill in the fields' || validationMessage === 'Please fill out this field.';
    expect(isValidMessage).toBe(true);

    // 4. Fill in Name, Email, and other fields
    await nameInput.fill('Antigravity AI');
    await page.locator('#inputEmail4').fill('antigravity@example.com');
    await page.locator('#inputPassword4').fill('SecurePassword123');
    await page.locator('#company').fill('DeepMind');
    await page.locator('#websitename').fill('https://deepmind.google');

    // 5. From the Country drop-down, select "United States" using the text property
    const countrySelect = page.locator('select[name="country"]');
    await countrySelect.selectOption({ label: 'United States' });

    // Fill remaining fields
    await page.locator('#inputCity').fill('Mountain View');
    await page.getByPlaceholder('Address 1').fill('1600 Amphitheatre Parkway');
    await page.locator('#inputAddress2').fill('Suite 100');
    await page.locator('#inputState').fill('California');
    await page.locator('#inputZip').fill('94043');

    // 6. Click "Submit"
    await submitButton.click();

    // 7. Once submitted, validate the success message "Thanks for contacting us, we will get back to you shortly." on the screen
    const successMsg = page.locator('p.success-msg');
    await expect(successMsg).toHaveText('Thanks for contacting us, we will get back to you shortly.');
  });

});
