# Saucedemo – Playwright Automation

Automated tests for [saucedemo.com](https://www.saucedemo.com), written in TypeScript with `@playwright/test`.

## Install and run

Requirements: Node.js 18 or later.

```bash
npm install                              # install the project packages
npx playwright install chromium firefox  # download the browsers (once per computer)
npx playwright test                      # run all tests on Chromium and Firefox
npx playwright show-report               # open the HTML report
```

Useful variations:

```bash
npx playwright test tests/login.spec.ts  # one file
npx playwright test --project=chromium   # one browser
npx playwright test --ui                 # interactive UI mode
```

**Visual test – first run:** the reference screenshots are created on the first run, so run this once before the regular run:

```bash
npx playwright test tests/visual.spec.ts --update-snapshots
```

The screenshots are saved in `tests/visual.spec.ts-snapshots/`, one per browser and operating system (for example `products-page-chromium-darwin.png`). Run the same command again only when the screen changes on purpose.

When a test fails, its trace is saved. Open it from the HTML report, or with `npx playwright show-trace <path-to-trace.zip>`.

## CI (GitHub Actions)

`.github/workflows/playwright.yml` runs all tests on every push and every Pull Request to `main`: it installs Node.js and the project, downloads Chromium and Firefox, runs `npx playwright test`, and uploads the HTML report as an artifact (download it from the run page under **Actions**).

The visual test is skipped in CI: its reference screenshots were created on macOS, and CI runs on Linux, where fonts render differently. To compare screenshots in CI too, the references should be created on Linux (for example in Playwright's Docker image).

## What is tested

| File | Tests |
|---|---|
| `tests/login.spec.ts` | Successful login with `standard_user`. Data-driven failures: locked-out user, wrong password, empty fields, empty password, each with its exact error message. |
| `tests/inventory.spec.ts` | Sorting by price (high to low) really sorts the list. Adding 2 products updates the cart counter to 2, removing one updates it to 1. |
| `tests/checkout.spec.ts` | Full E2E purchase until "Thank you for your order!". Checks that the *Item total* equals the sum of the selected products' prices. |
| `tests/api.spec.ts` | Bonus: short API tests against jsonplaceholder.typicode.com with the `request` fixture: GET, POST (201) and a 404 for a missing post. Run on Chromium only, because API tests don't use a browser. |
| `tests/visual.spec.ts` | Bonus: visual comparison of the products page with `toHaveScreenshot`. |
| `tests/problem-user.spec.ts` | Bonus: reveals two bugs of `problem_user` (all products show the same image; typing a last name overwrites the first name). |

## Project structure

```
pages/          Page Object Model – one class per page (locators + actions)
fixtures/       Custom fixtures: a logged-in user, and ready page objects
test-data/      Users, login failure cases, customer details
utils/          Small helpers (parsing prices)
tests/          Test files
playwright.config.ts
```

## Decisions

- **Page Object Model.** Each page has one class that holds its locators and actions. Tests read like steps, and a UI change is fixed in one place.
- **`loggedIn` custom fixture.** A test that needs a logged-in user simply asks for it: `async ({ loggedIn, inventoryPage }) => ...`. The fixture logs in as `standard_user` through the UI (`LoginPage.loginAsStandardUser()`) before the test starts. The login logic lives in one place, and each test shows clearly whether it starts logged in. Logging in through the UI keeps the tests simple and independent; the cost is a few extra seconds per test (see improvements).
- **Page objects as custom fixtures.** `fixtures/fixtures.ts` extends Playwright's `test`, so each test receives ready page objects (`{ loginPage, inventoryPage }`) instead of creating them.
- **Stable selectors.** The site marks its elements with `data-test`, so `testIdAttribute` is set to `data-test` and the tests use `getByTestId()`. Buttons inside a product card are found by role and name. No CSS paths, no `nth-child`.
- **No fixed waits.** No `waitForTimeout`. The tests rely on Playwright's auto-waiting and on web-first assertions (`toHaveText`, `toHaveCount`), which retry until the condition is met. After sorting, the test first waits for the sort label to change, and only then reads the prices.
- **Data-driven login failures.** The cases live in `test-data/login-failures.ts`. Adding a case means adding one object, without new test code.
- **Independent tests.** Every test gets a fresh browser context with an empty cart, so tests can run in parallel and in any order.
- **Known bugs with `test.fail()`.** The `problem_user` tests run for `standard_user` too, to prove the test itself is correct. For `problem_user` they are marked as expected failures, so the run stays green while the bug is documented. If the bug is fixed, Playwright reports an unexpected pass.
- **Visual test on one stable screen.** The products page has no changing data (dates, random content), so a screenshot comparison is reliable there. Playwright keeps a separate baseline per browser and operating system.
- **Configuration.** Chromium and Firefox, HTML reporter, trace and screenshot kept on failure, one retry on CI only.

## Assumptions and limitations

- The tests run against the public demo site, so they depend on its availability and its current texts and prices.

## What I would improve with more time

- Make the `loggedIn` fixture faster with `storageState`: log in once in a setup project, save the session, and load it in every test instead of logging in through the UI each time. This matters as the suite grows.
- Visual comparison for more screens. Screenshots depend on the operating system and fonts, so in CI the baselines should be created inside the same Docker image that runs the tests.
- More checks in the E2E flow: tax and total, cancelling a checkout, checkout validation errors.
- Tests for the other demo users, such as `performance_glitch_user` and `error_user`.
- Reading the expected products and prices from one data file, so the same flow can run with different baskets.
