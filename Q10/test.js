// Experiment 10: Install and Explore Selenium for Automated Testing
// Opens Google in Chrome and confirms the page loaded successfully

// Installation (run once in terminal):
//   npm install selenium-webdriver

const { Builder, By } = require("selenium-webdriver");

async function exploreSelenium() {
    // Launch Chrome browser
    let driver = await new Builder().forBrowser("chrome").build();

    try {
        // Open Google
        await driver.get("https://www.google.com");

        // Get and print the page title
        let title = await driver.getTitle();
        console.log("Page Title:", title);

        // Confirm page loaded
        if (title.toLowerCase().includes("google")) {
            console.log("TEST PASSED: Google opened successfully");
        } else {
            console.log("TEST FAILED: Unexpected page");
        }

    } finally {
        // Always close the browser
        await driver.quit();
    }
}

exploreSelenium();
