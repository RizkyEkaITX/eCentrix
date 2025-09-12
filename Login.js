const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Login Test - Maybank Ecentrix", function () {
    this.timeout(60000); // 60 detik biar tidak timeout

    let driver;

    before(async function () {
        let options = new chrome.Options();
        options.addArguments("--headless=new");
        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    it("should login successfully with valid credentials", async function () {
    await driver.get("https://app81.ecentrix.net/maybank/index.php/Login");

    await driver.findElement(By.id("U")).sendKeys("adminkiki");
    await driver.findElement(By.id("P")).sendKeys("adminkiki12345");
    await driver.findElement(By.id("btnSubmit")).click();

    // Assertion: cek logo text
    let titleText = await driver.findElement(By.css(".P")).getText();
    assert.strictEqual(
      titleText.includes("Home"),
      true,
      'Title does not include "Home"'
        );
    });
});
