import { Builder, Browser, until } from "selenium-webdriver";

class Base {
  constructor() {
    this.driver = new Builder().forBrowser(Browser.CHROME).build();
  }

  async waitForElement(locator) {
    return await this.driver.wait(until.elementLocated(locator), 10000);
  }

  async browserClose() {
    await this.driver.quit();
  }
}

export { Base };
