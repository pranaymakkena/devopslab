// Experiment 12: Selenium test cases for the Docker containerized app (Experiment 7)
// The app returns "Hello from Docker Container!" on port 3000
//
// Prerequisites:
//   1. Build Docker image:  docker build -t docker-app:latest ./Q7
//   2. Run container:       docker run -d -p 3000:3000 docker-app:latest
//   3. Install driver:      npm install selenium-webdriver
//   4. Run tests:           node test.js

const { Builder, By } = require("selenium-webdriver");

async function testDockerApp() {
    let driver = await new Builder().forBrowser("chrome").build();
    let passed = 0;
    let failed = 0;

    try {
        // Open the containerized application
        await driver.get("http://localhost:3000");

        let body = await driver.findElement(By.tagName("body")).getText();
        console.log("Application output:", body);

        // Test Case 1: Page loads successfully
        let title = await driver.getTitle();
        if (title !== null) {
            console.log("Test 1 PASSED: Page loaded");
            passed++;
        } else {
            console.log("Test 1 FAILED: Page did not load");
            failed++;
        }

        // Test Case 2: Response contains expected message
        if (body.includes("Hello from Docker Container!")) {
            console.log("Test 2 PASSED: Correct message displayed");
            passed++;
        } else {
            console.log("Test 2 FAILED: Expected 'Hello from Docker Container!'");
            failed++;
        }

        // Test Case 3: Response is not empty
        if (body.trim().length > 0) {
            console.log("Test 3 PASSED: Response is not empty");
            passed++;
        } else {
            console.log("Test 3 FAILED: Response is empty");
            failed++;
        }

    } finally {
        await driver.quit();
        console.log("\n--- Test Summary ---");
        console.log("Passed: " + passed);
        console.log("Failed: " + failed);
    }
}

testDockerApp();
