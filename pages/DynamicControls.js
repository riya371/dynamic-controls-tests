import { By, until } from "selenium-webdriver";
import { Base } from "./Base.js";

class DynamicControls extends Base {
  constructor() {
    super();

    // checkbox section
    this.checkbox = By.css("#checkbox-example input[type='checkbox']");
    this.removeBtn = By.css("#checkbox-example button");
    this.checkboxMessage = By.css("#checkbox-example #message");

    // text field section
    this.textField = By.css("#input-example input[type='text']");
    this.enableBtn = By.css("#input-example button");
    this.inputMessage = By.css("#input-example #message");

    this.name = "Riya";
  }

  async browserOpen() {
    await this.driver.get(
      "https://the-internet.herokuapp.com/dynamic_controls",
    );
  }

  // Test 1: checkbox
  async clickRemove() {
    // keep a reference so we can wait until it disappears
    this.checkboxEl = await this.waitForElement(this.checkbox);
    await this.driver.findElement(this.removeBtn).click();
  }

  async waitUntilCheckboxGone() {
    await this.driver.wait(until.stalenessOf(this.checkboxEl), 10000);
  }

  async isCheckboxPresent() {
    const found = await this.driver.findElements(this.checkbox);
    return found.length > 0;
  }

  async getCheckboxMessage() {
    const el = await this.waitForElement(this.checkboxMessage);
    await this.driver.wait(until.elementTextIs(el, "It's gone!"), 10000);
    return await el.getText();
  }

  //  Test 2: text field 
  async isFieldEnabled() {
    await this.waitForElement(this.textField);
    return await this.driver.findElement(this.textField).isEnabled();
  }

  async clickEnable() {
    await this.waitForElement(this.enableBtn);
    await this.driver.findElement(this.enableBtn).click();
  }

  async waitUntilFieldEnabled() {
    const field = await this.driver.findElement(this.textField);
    await this.driver.wait(until.elementIsEnabled(field), 10000);
  }

  async enterName() {
    await this.driver.findElement(this.textField).sendKeys(this.name);
  }

  async getFieldValue() {
    return await this.driver.findElement(this.textField).getAttribute("value");
  }

  async getInputMessage() {
    const el = await this.waitForElement(this.inputMessage);
    await this.driver.wait(until.elementTextIs(el, "It's enabled!"), 10000);
    return await el.getText();
  }
}

export { DynamicControls };
