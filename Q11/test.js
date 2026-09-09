// Experiment 11: Selenium test for the Addition Calculator (index.html)
// Opens the page, enters two numbers, clicks Add, and verifies the result

// Run the page first using Live Server or any static server on port 5500
// Then run: node test.js

const { Builder, By } = require("selenium-webdriver");

async function testAddition() {
    let driver = await new Builder().forBrowser("chrome").build();

    try {
        // Open the addition calculator
        await driver.get("http://localhost:5500/Q11/index.html");

        // Enter first number
        await driver.findElement(By.id("num1")).sendKeys("10");

        // Enter second number
        await driver.findElement(By.id("num2")).sendKeys("20");

        // Click the Add button
        await driver.findElement(By.tagName("button")).click();

        // Read the result text
        let result = await driver.findElement(By.id("result")).getText();
        console.log("Result displayed:", result);

        // Verify the expected output
        if (result === "Result: 30") {
            console.log("TEST PASSED: 10 + 20 = 30");
        } else {
            console.log("TEST FAILED: Expected 'Result: 30', got '" + result + "'");
        }

    } finally {
        await driver.quit();
    }
}

testAddition();
