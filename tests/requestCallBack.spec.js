const { test, expect } = require('@playwright/test');

test('Request a call back form automation', async ({ page }) => {
  // 1. פתיחת האתר
  await page.goto('https://test.netlify.app/');

  // 2. מילוי שדות הטופס (שימוש בסלקטורים מיושרים לפי ה-DOM הטיפוסי)
  await page.fill('input[id="name"], input[name="name"]', 'Eden Automation');
  await page.fill('input[type="email"], input[name="email"]', 'eden@test.com');
  await page.fill('input[type="tel"], input[name="phone"]', '0501234567');
  await page.fill('input[name="company"]', 'Jones Automation');
  await page.fill('input[name="website"]', 'https://example.com');

  // 3. BONUS - שינוי מספר עובדים ל-51-500
  // טיפ: אם יש ל-select attribute של name או id (למשל name="employees"), עדיף להשתמש בו.
  const employeesDropdown = page.locator('select'); 
  await employeesDropdown.selectOption({ label: '51-500' });

  // 4. צילום מסך לפני שליחה
  await page.screenshot({ path: 'before-submit.png', fullPage: true });

  // 5. לחיצה על כפתור השליחה והמתנה לניווט
  // שימוש ב-Role נחשב Best Practice באוטומציה מודרנית
  const submitButton = page.getByRole('button', { name: /Request a call back/i });
  await submitButton.click();

  // 6. בדיקה שהגענו לעמוד תודה (המתנה מובנית של Playwright)
  await expect(page).toHaveURL(/thank|success/i);

  // 7. הדפסה לקונסול כפי שנדרש במטלה
  console.log('Reached thank you page successfully');
});