const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Login Test - Maybank Ecentrix", function () {
    this.timeout(60000);

    let driver;

    before(async function () {
        let options = new chrome.Options();
        // comment baris di bawah kalau mau lihat popup browser
        // options.addArguments("--headless=new");

        driver = await new Builder()
            .forBrowser("chrome")
            .setChromeOptions(options)
            .build();
    });

    after(async function () {
        if (driver) {
            console.log("⏳ Tunggu 10 detik sebelum browser ditutup...");
            await driver.sleep(10000); // tunggu 10 detik
            await driver.quit();       // lalu tutup browser
        }
    });

    it("should login successfully with valid credentials", async function () {
        await driver.get("https://app81.ecentrix.net/maybank/index.php/Login");

        await driver.findElement(By.id("U")).sendKeys("adminkiki");
        await driver.findElement(By.id("P")).sendKeys("adminkiki12345");
        await driver.findElement(By.id("btnSubmit")).click();

        let currentUrl = await driver.getCurrentUrl();
        assert.notStrictEqual(
            currentUrl,
            "https://app81.ecentrix.net/maybank/index.php/Login",
            "Login gagal: masih di halaman login"
        );
    });
});
