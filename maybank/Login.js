    const { Builder, By, Key, until } = require("selenium-webdriver");
    const assert = require("assert");
    const chrome = require("selenium-webdriver/chrome");

    async function LoginTest() {
    // Menambahkan chrome option untuk menggunakan User-Agent yang menyerupai browser asli
    let options = new chrome.Options();
    options.addArguments("--headless");

    // Membuat koneksi dengan webdriver
    let driver = await new Builder()
        .forBrowser("chrome")
        .setChromeOptions(options)
        .build();

    // Exception Handling & Conclusion
    try {
        // Buka URL di browser
        await driver.get("https://app81.ecentrix.net/maybank/index.php/Login");

        await driver.findElement(By.id("U")).sendKeys("adminkiki");
        await driver.findElement(By.id("P")).sendKeys("adminkiki12345");

        await driver.findElement(By.id("btnSubmit")).click();
    
    }}

    saucedemoLoginTest();
