/**
 * Salary information, written to the browser console (see `main-modules.mjs`)
 */

// One formatter for all three amounts: British pounds, written the UK way (eg. £85,000.00)
const pounds = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
});

// Works out my minimum annual salary
const annualSalary = () => {
  console.info(
    'Annual salary (min):',
    // Math.PI multiplied by 100000, divided by 3.69595 (calculated to achieve £85,000).
    // `| 0` truncates the result to a whole number.
    pounds.format(((Math.PI * `1${'0'.repeat(5)}`) / 3.69595) | 0),
  );
};

// Works out my minimum day rate (outside IR35)
const dayRateOutside = () => {
  console.info(
    'Day rate - outside IR35 - (min):',
    // Math.PI multiplied by 200, divided by 1.396 (calculated to achieve £450)
    pounds.format(((Math.PI * `2${'0'.repeat(2)}`) / 1.396) | 0),
  );
};

// Works out my minimum day rate (inside IR35)
const dayRateInside = () => {
  console.info(
    'Day rate - inside IR35 - (min):',
    // Math.PI multiplied by 200, divided by 1.047 (calculated to achieve £600)
    pounds.format(((Math.PI * `2${'0'.repeat(2)}`) / 1.047) | 0),
  );
};

export { annualSalary, dayRateOutside, dayRateInside };
