import assert from "assert";
import { DynamicControls } from "../pages/DynamicControls.js";

// each test gets a brand new browser and a freshly opened page
async function runTest(name, testFn) {
  const page = new DynamicControls();
  try {
    await page.browserOpen();
    await testFn(page);
    console.log(`PASS: ${name}`);
  } catch (err) {
    console.log(`FAIL: ${name}`);
    console.log(err.message);
    process.exitCode = 1;
  } finally {
    await page.browserClose();
  }
}

await runTest("Test 1: Remove the checkbox", async (page) => {
  assert.strictEqual(await page.isCheckboxPresent(), true);

  await page.clickRemove();
  await page.waitUntilCheckboxGone();

  assert.strictEqual(await page.getCheckboxMessage(), "It's gone!");
  assert.strictEqual(await page.isCheckboxPresent(), false);
});

await runTest("Test 2: Enable the text field", async (page) => {
  assert.strictEqual(await page.isFieldEnabled(), false);

  await page.clickEnable();
  await page.waitUntilFieldEnabled();
  await page.enterName();

  assert.strictEqual(await page.getFieldValue(), page.name);
  assert.strictEqual(await page.getInputMessage(), "It's enabled!");
});
